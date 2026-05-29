import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RestaurantDocument } from './schemas/restaurant.schema';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectModel(RestaurantDocument.name) private restaurantModel: Model<RestaurantDocument>,
  ) {}

  async findAll(): Promise<RestaurantDocument[]> {
    return this.restaurantModel.find().exec();
  }

  async findById(id: string): Promise<RestaurantDocument | null> {
    return this.restaurantModel.findById(id).exec();
  }

  async create(createDto: any): Promise<RestaurantDocument> {
    const newRestaurant = new this.restaurantModel(createDto);
    return newRestaurant.save();
  }

  async update(id: string, updateDto: any): Promise<RestaurantDocument | null> {
    return this.restaurantModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
  }
}
