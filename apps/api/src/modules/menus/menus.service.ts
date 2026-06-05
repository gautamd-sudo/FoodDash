import { Injectable, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MenuItemDocument } from './schemas/menu.schema';
import { MenuCategoryDocument } from './schemas/menu-category.schema';
import { CreateMenuCategoryDto, UpdateMenuCategoryDto, SortMenuCategoryDto } from './dto/menu-category.dto';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class MenusService {
  constructor(
    @InjectModel(MenuItemDocument.name) private menuItemModel: Model<MenuItemDocument>,
    @InjectModel(MenuCategoryDocument.name) private menuCategoryModel: Model<MenuCategoryDocument>,
    @Inject(CACHE_MANAGER) private cacheManager: Cache
  ) {}

  private getCacheKey(restaurantId: string): string {
    return `menus:rest:${restaurantId}`;
  }

  // --- MENU ITEMS ---
  async findByRestaurantId(restaurantId: string): Promise<MenuItemDocument[]> {
    const key = this.getCacheKey(restaurantId);
    try {
      const cached = await this.cacheManager.get<MenuItemDocument[]>(key);
      if (cached) return cached;
    } catch (e) {}

    const data = await this.menuItemModel.find({ restaurantId }).exec();
    try {
      await this.cacheManager.set(key, data, 3600);
    } catch (e) {}
    
    return data;
  }

  async findById(id: string): Promise<MenuItemDocument | null> {
    return this.menuItemModel.findById(id).exec();
  }

  async create(createDto: any): Promise<MenuItemDocument> {
    const newItem = new this.menuItemModel(createDto);
    const saved = await newItem.save();
    try { await this.cacheManager.del(this.getCacheKey(saved.restaurantId.toString())); } catch (e) {}
    return saved;
  }

  async update(id: string, updateDto: any): Promise<MenuItemDocument | null> {
    const updated = await this.menuItemModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
    if (updated) {
      try { await this.cacheManager.del(this.getCacheKey(updated.restaurantId.toString())); } catch (e) {}
    }
    return updated;
  }

  async delete(id: string): Promise<any> {
    const item = await this.menuItemModel.findById(id);
    if (item) {
      try { await this.cacheManager.del(this.getCacheKey(item.restaurantId.toString())); } catch (e) {}
      return this.menuItemModel.findByIdAndDelete(id).exec();
    }
    return null;
  }

  // --- MENU CATEGORIES ---
  async getCategories(restaurantId: string): Promise<MenuCategoryDocument[]> {
    const key = `menus:cats:${restaurantId}`;
    try {
      const cached = await this.cacheManager.get<MenuCategoryDocument[]>(key);
      if (cached) return cached;
    } catch (e) {}

    const data = await this.menuCategoryModel.find({ restaurantId }).sort({ sortOrder: 1 }).exec();
    try {
      await this.cacheManager.set(key, data, 3600);
    } catch (e) {}
    return data;
  }

  private async invalidateCategoriesCache(restaurantId: string) {
    try { await this.cacheManager.del(`menus:cats:${restaurantId}`); } catch (e) {}
  }

  async createCategory(dto: CreateMenuCategoryDto): Promise<MenuCategoryDocument> {
    const category = new this.menuCategoryModel(dto);
    const saved = await category.save();
    await this.invalidateCategoriesCache(saved.restaurantId.toString());
    return saved;
  }

  async updateCategory(id: string, dto: UpdateMenuCategoryDto): Promise<MenuCategoryDocument | null> {
    const updated = await this.menuCategoryModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (updated) await this.invalidateCategoriesCache(updated.restaurantId.toString());
    return updated;
  }

  async deleteCategory(id: string): Promise<any> {
    const cat = await this.menuCategoryModel.findById(id);
    if (cat) {
      await this.invalidateCategoriesCache(cat.restaurantId.toString());
      return this.menuCategoryModel.findByIdAndDelete(id).exec();
    }
    return null;
  }

  async sortCategories(categories: SortMenuCategoryDto[]): Promise<void> {
    const bulkOps = categories.map((cat) => ({
      updateOne: {
        filter: { _id: cat.id },
        update: { $set: { sortOrder: cat.sortOrder } },
      },
    }));
    if (bulkOps.length > 0) {
      await this.menuCategoryModel.bulkWrite(bulkOps);
      // Invalidate all related categories
      // Need a more robust way to find restaurantIds or just clear all categories cache (simplified for here)
      // Assuming sortCategories is usually called with categories of the SAME restaurant.
      if (categories && categories.length > 0) {
        const firstCat = await this.menuCategoryModel.findById(categories[0]?.id);
        if (firstCat) await this.invalidateCategoriesCache(firstCat.restaurantId.toString());
      }
    }
  }
}
