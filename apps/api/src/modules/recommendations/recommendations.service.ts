import { Injectable, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { OrderDocument, OrderDocumentType } from '../orders/schemas/order.schema';
import { RestaurantDocument, RestaurantDocumentType } from '../restaurants/schemas/restaurant.schema';
import { MenuItemDocument, MenuItemDocumentType } from '../menus/schemas/menu.schema';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class RecommendationsService {
  constructor(
    @InjectModel(OrderDocument.name) private readonly orderModel: Model<OrderDocumentType>,
    @InjectModel(RestaurantDocument.name) private readonly restaurantModel: Model<RestaurantDocumentType>,
    @InjectModel(MenuItemDocument.name) private readonly menuItemModel: Model<MenuItemDocumentType>,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache
  ) {}

  /**
   * Get globally popular restaurants based on recent order volume and rating.
   */
  async getPopularRestaurants(lat?: number, lng?: number, limit = 10) {
    const cacheKey = `recs:popular_restaurants:${lat || 0}:${lng || 0}:${limit}`;
    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;
    } catch (e) {}

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    // Score based on (Order Count * 0.7) + (Rating * 0.3)
    const pipeline: any[] = [
      { $match: { createdAt: { $gte: sevenDaysAgo }, status: 'DELIVERED' } },
      { $group: { _id: '$restaurantId', orderCount: { $sum: 1 } } },
      { $sort: { orderCount: -1 } },
      { $limit: limit * 2 },
      {
        $lookup: {
          from: 'restaurantdocuments',
          localField: '_id',
          foreignField: '_id',
          as: 'restaurant'
        }
      },
      { $unwind: '$restaurant' },
      { $match: { 'restaurant.isOpen': true, 'restaurant.approvalStatus': 'APPROVED' } }
    ];

    if (lat && lng) {
      pipeline.push({
        $match: {
          'restaurant.location': {
            $geoWithin: {
              $centerSphere: [[lng, lat], 15 / 6378.1] // 15km radius
            }
          }
        }
      });
    }

    pipeline.push({
      $project: {
        _id: '$restaurant._id',
        name: '$restaurant.name',
        imageUrl: '$restaurant.imageUrl',
        rating: '$restaurant.rating',
        tags: '$restaurant.tags',
        score: {
          $add: [
            { $multiply: ['$orderCount', 0.7] },
            { $multiply: ['$restaurant.rating', 0.3] }
          ]
        }
      }
    });

    pipeline.push({ $sort: { score: -1 } });
    pipeline.push({ $limit: limit });

    const results = await this.orderModel.aggregate(pipeline);

    try { await this.cacheManager.set(cacheKey, results, 1800); /* 30 min */ } catch (e) {}
    return results;
  }

  /**
   * Get trending dishes platform-wide or for a specific restaurant.
   */
  async getTrendingDishes(restaurantId?: string, limit = 10) {
    const cacheKey = `recs:trending_dishes:${restaurantId || 'global'}:${limit}`;
    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;
    } catch (e) {}

    const fortyEightHoursAgo = new Date();
    fortyEightHoursAgo.setHours(fortyEightHoursAgo.getHours() - 48);

    const matchStage: any = { createdAt: { $gte: fortyEightHoursAgo }, status: { $ne: 'CANCELLED' } };
    if (restaurantId) {
      matchStage.restaurantId = new Types.ObjectId(restaurantId);
    }

    const results = await this.orderModel.aggregate([
      { $match: matchStage },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.menuItemId',
          orderCount: { $sum: '$items.quantity' }
        }
      },
      { $sort: { orderCount: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: 'menuitemdocuments',
          localField: '_id',
          foreignField: '_id',
          as: 'menuItem'
        }
      },
      { $unwind: '$menuItem' },
      { $match: { 'menuItem.isAvailable': true } },
      {
        $project: {
          _id: '$menuItem._id',
          name: '$menuItem.name',
          description: '$menuItem.description',
          price: '$menuItem.price',
          imageUrl: '$menuItem.imageUrl',
          restaurantId: '$menuItem.restaurantId',
          orderCount: 1
        }
      }
    ]);

    try { await this.cacheManager.set(cacheKey, results, 900); /* 15 min */ } catch (e) {}
    return results;
  }

  /**
   * Frequently Ordered Together (Market Basket Analysis approximation).
   */
  async getFrequentlyOrderedTogether(menuItemId: string, limit = 3) {
    const cacheKey = `recs:freq_together:${menuItemId}:${limit}`;
    try {
      const cached = await this.cacheManager.get(cacheKey);
      if (cached) return cached;
    } catch (e) {}

    const results = await this.orderModel.aggregate([
      // Find all orders that contain the target item
      { $match: { 'items.menuItemId': new Types.ObjectId(menuItemId) } },
      // Unwind all items in those orders
      { $unwind: '$items' },
      // Exclude the target item itself
      { $match: { 'items.menuItemId': { $ne: new Types.ObjectId(menuItemId) } } },
      // Group by the other items and count occurrences
      {
        $group: {
          _id: '$items.menuItemId',
          coOccurrenceCount: { $sum: 1 }
        }
      },
      { $sort: { coOccurrenceCount: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: 'menuitemdocuments',
          localField: '_id',
          foreignField: '_id',
          as: 'menuItem'
        }
      },
      { $unwind: '$menuItem' },
      { $match: { 'menuItem.isAvailable': true } },
      {
        $project: {
          _id: '$menuItem._id',
          name: '$menuItem.name',
          price: '$menuItem.price',
          imageUrl: '$menuItem.imageUrl',
          coOccurrenceCount: 1
        }
      }
    ]);

    try { await this.cacheManager.set(cacheKey, results, 3600); /* 1 hour */ } catch (e) {}
    return results;
  }

  /**
   * Personalized recommendations based on user's past order history.
   */
  async getPersonalizedRecommendations(userId: string, lat?: number, lng?: number, limit = 10) {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    // 1. Get user's recent orders to extract favorite cuisines/restaurants
    const recentOrders = await this.orderModel.find({
      userId: new Types.ObjectId(userId),
      createdAt: { $gte: thirtyDaysAgo }
    }).populate('restaurantId', 'cuisineTypes').lean();

    if (!recentOrders.length) {
      // Fallback to general popular restaurants if no history
      return this.getPopularRestaurants(lat, lng, limit);
    }

    const favoriteRestaurantIds = new Set<string>();
    const cuisineScores: Record<string, number> = {};

    for (const order of recentOrders) {
      favoriteRestaurantIds.add((order.restaurantId as any)._id.toString());
      const cuisines = (order.restaurantId as any).cuisineTypes || [];
      for (const cuisine of cuisines) {
        cuisineScores[cuisine] = (cuisineScores[cuisine] || 0) + 1;
      }
    }

    // Sort cuisines by frequency
    const topCuisines = Object.entries(cuisineScores)
      .sort((a, b) => b[1] - a[1])
      .map(([cuisine]) => cuisine)
      .slice(0, 3);

    // 2. Find recommended restaurants
    // Criteria: Matching top cuisines, highly rated, excluding already tried ones
    const pipeline: any[] = [
      { 
        $match: { 
          _id: { $nin: Array.from(favoriteRestaurantIds).map(id => new Types.ObjectId(id)) },
          cuisineTypes: { $in: topCuisines },
          approvalStatus: 'APPROVED',
          isOpen: true
        } 
      }
    ];

    if (lat && lng) {
      pipeline.push({
        $match: {
          location: {
            $geoWithin: {
              $centerSphere: [[lng, lat], 15 / 6378.1]
            }
          }
        }
      });
    }

    pipeline.push({ $sort: { rating: -1 } });
    pipeline.push({ $limit: limit });

    const personalized = await this.restaurantModel.aggregate(pipeline);

    // If personalized results are too few, pad with popular
    if (personalized.length < limit) {
      const padding = await this.getPopularRestaurants(lat, lng, limit - personalized.length) as any[];
      const existingIds = new Set(personalized.map(p => p._id.toString()));
      for (const p of padding) {
        if (!existingIds.has(p._id.toString())) {
          personalized.push(p);
        }
      }
    }

    return personalized;
  }
}
