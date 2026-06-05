import { Injectable, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RestaurantDocument, RestaurantDocumentType } from '../restaurants/schemas/restaurant.schema';
import { MenuItemDocument, MenuItemDocumentType } from '../menus/schemas/menu.schema';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

export interface SearchQueryDto {
  query: string;
  lat?: number;
  lng?: number;
  radiusKm?: number;
  cuisine?: string;
  sortBy?: 'relevance' | 'rating' | 'distance' | 'deliveryFee';
  limit?: number;
  skip?: number;
}

@Injectable()
export class SearchService {
  constructor(
    @InjectModel(RestaurantDocument.name) private restaurantModel: Model<RestaurantDocumentType>,
    @InjectModel(MenuItemDocument.name) private menuItemModel: Model<MenuItemDocumentType>,
    @Inject(CACHE_MANAGER) private cacheManager: Cache
  ) {}

  /**
   * Universal search across restaurants, cuisines, and menu items.
   * Utilizes MongoDB Atlas Search ($search) for fuzzy matching and autocomplete.
   */
  async globalSearch(params: SearchQueryDto) {
    const { query, lat, lng, radiusKm = 10, cuisine, sortBy = 'relevance', limit = 20, skip = 0 } = params;
    
    // Check cache for this exact query
    const cacheKey = `search:${JSON.stringify(params)}`;
    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;
    } catch(e) {}

    // Atlas Search Aggregation Pipeline for Restaurants
    const pipeline: any[] = [];

    // 1. Full-text / Fuzzy Search
    if (query) {
      pipeline.push({
        $search: {
          index: 'default', // Name of the Atlas Search Index on the 'restaurantdocuments' collection
          compound: {
            should: [
              {
                autocomplete: {
                  query: query,
                  path: 'name',
                  fuzzy: { maxEdits: 1, prefixLength: 1 },
                  score: { boost: { value: 3 } }
                }
              },
              {
                text: {
                  query: query,
                  path: ['cuisineTypes', 'tags'],
                  fuzzy: { maxEdits: 1 },
                  score: { boost: { value: 2 } }
                }
              }
            ]
          }
        }
      });
    }

    // 2. Geospatial Filtering (if coords provided)
    if (lat && lng) {
      const geoFilter = {
        $geoNear: {
          near: { type: 'Point', coordinates: [lng, lat] },
          distanceField: 'distance',
          maxDistance: radiusKm * 1000,
          spherical: true,
          // If no $search is used, $geoNear must be the first stage.
          // In Atlas, $search must be first. So we use traditional $match if $search is first.
        }
      };

      if (!query) {
        pipeline.push(geoFilter);
      } else {
        pipeline.push({
          $match: {
            location: {
              $geoWithin: {
                $centerSphere: [[lng, lat], radiusKm / 6378.1] // rad
              }
            }
          }
        });
      }
    }

    // 3. Status and Cuisine Filters
    const matchStage: any = { approvalStatus: 'APPROVED', isOpen: true };
    if (cuisine) {
      matchStage.cuisineTypes = { $in: [cuisine] };
    }
    
    if (query || (lat && lng && !query)) {
      pipeline.push({ $match: matchStage });
    } else {
      // If absolutely no query or location, just match
      pipeline.push({ $match: matchStage });
    }

    // 4. Sorting
    if (sortBy === 'rating') {
      pipeline.push({ $sort: { rating: -1 } });
    } else if (sortBy === 'deliveryFee') {
      pipeline.push({ $sort: { deliveryFee: 1 } });
    } else if (sortBy === 'distance' && lat && lng && !query) {
      // $geoNear automatically sorts by distance
    } else if (sortBy === 'relevance' && query) {
      // Add text score meta projection
      pipeline.push({ $addFields: { score: { $meta: 'searchScore' } } });
      pipeline.push({ $sort: { score: -1 } });
    }

    // 5. Pagination
    pipeline.push({ $skip: Number(skip) });
    pipeline.push({ $limit: Number(limit) });

    const restaurants = await this.restaurantModel.aggregate(pipeline);

    // 6. Search Menu Items (Parallel)
    let menuItems: any[] = [];
    if (query) {
      menuItems = await this.menuItemModel.aggregate([
        {
          $search: {
            index: 'menu_items_search',
            compound: {
              should: [
                {
                  autocomplete: {
                    query: query,
                    path: 'name',
                    fuzzy: { maxEdits: 1 }
                  }
                },
                {
                  text: {
                    query: query,
                    path: 'description'
                  }
                }
              ]
            }
          }
        },
        { $match: { isAvailable: true } },
        { $limit: 10 },
        {
          $lookup: {
            from: 'restaurantdocuments',
            localField: 'restaurantId',
            foreignField: '_id',
            as: 'restaurant'
          }
        },
        { $unwind: '$restaurant' },
        { $match: { 'restaurant.isOpen': true, 'restaurant.approvalStatus': 'APPROVED' } },
        {
          $project: {
            name: 1,
            description: 1,
            price: 1,
            imageUrl: 1,
            restaurantId: 1,
            restaurantName: '$restaurant.name'
          }
        }
      ]);
    }

    const results = {
      restaurants,
      menuItems,
      totalRestaurants: restaurants.length, // accurate pagination would require a $count facet
      totalMenuItems: menuItems.length
    };

    try { await this.cacheManager.set(cacheKey, results, 120); } catch(e) {}
    
    return results;
  }
}
