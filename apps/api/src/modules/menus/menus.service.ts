import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MenuItemDocument } from './schemas/menu.schema';

@Injectable()
export class MenusService {
  constructor(@InjectModel(MenuItemDocument.name) private menuItemModel: Model<MenuItemDocument>) {}

  async findByRestaurantId(restaurantId: string): Promise<MenuItemDocument[]> {
    return this.menuItemModel.find({ restaurantId }).exec();
  }

  async findById(id: string): Promise<MenuItemDocument | null> {
    return this.menuItemModel.findById(id).exec();
  }

  async create(createDto: any): Promise<MenuItemDocument> {
    const newItem = new this.menuItemModel(createDto);
    return newItem.save();
  }

  async update(id: string, updateDto: any): Promise<MenuItemDocument | null> {
    return this.menuItemModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
  }

  async delete(id: string): Promise<any> {
    return this.menuItemModel.findByIdAndDelete(id).exec();
  }
}
