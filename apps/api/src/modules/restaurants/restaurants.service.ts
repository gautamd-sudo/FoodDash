import { Injectable, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RestaurantDocument } from './schemas/restaurant.schema';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class RestaurantsService {
  private readonly CACHE_KEY_ALL = 'restaurants:all';

  constructor(
    @InjectModel(RestaurantDocument.name) private restaurantModel: Model<RestaurantDocument>,
    @Inject(CACHE_MANAGER) private cacheManager: Cache
  ) {}

  async findAll(): Promise<RestaurantDocument[]> {
    try {
      const cached = await this.cacheManager.get<RestaurantDocument[]>(this.CACHE_KEY_ALL);
      if (cached) return cached;
    } catch (e) {
      console.error('Redis Cache Get Error:', e);
    }

    const data = await this.restaurantModel.find().exec();

    try {
      // Set TTL to 1 hour
      await this.cacheManager.set(this.CACHE_KEY_ALL, data, 3600);
    } catch (e) {
      console.error('Redis Cache Set Error:', e);
    }
    
    return data;
  }

  async findById(id: string): Promise<RestaurantDocument | null> {
    const cacheKey = `restaurants:${id}`;
    try {
      const cached = await this.cacheManager.get<RestaurantDocument>(cacheKey);
      if (cached) return cached;
    } catch (e) {
      console.error('Redis Cache Get Error:', e);
    }

    const data = await this.restaurantModel.findById(id).exec();
    if (data) {
      try {
        await this.cacheManager.set(cacheKey, data, 3600);
      } catch (e) {}
    }
    return data;
  }

  async create(createDto: any): Promise<RestaurantDocument> {
    const newRestaurant = new this.restaurantModel(createDto);
    const saved = await newRestaurant.save();
    try {
      await this.cacheManager.del(this.CACHE_KEY_ALL);
    } catch (e) {}
    return saved;
  }

  async update(id: string, updateDto: any): Promise<RestaurantDocument | null> {
    const updated = await this.restaurantModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
    if (updated) {
      try {
        await this.cacheManager.del(this.CACHE_KEY_ALL);
        await this.cacheManager.del(`restaurants:${id}`);
      } catch (e) {}
    }
    return updated;
  }
}
