import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CartDocument, CartDocumentType } from './schemas/cart.schema';
import { MenuItemDocument, MenuItemDocumentType } from '../menus/schemas/menu.schema';
import { RestaurantDocument, RestaurantDocumentType } from '../restaurants/schemas/restaurant.schema';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Injectable()
export class CartsService {
  constructor(@InjectModel(CartDocument.name) private cartModel: Model<CartDocumentType>,
    @InjectModel(MenuItemDocument.name) private menuItemModel: Model<MenuItemDocumentType>,
    @InjectModel(RestaurantDocument.name) private restaurantModel: Model<RestaurantDocumentType>,
  ) {}

  async getCart(userId: string): Promise<CartDocumentType> {
    const cart = await this.cartModel.findOne({ userId: new Types.ObjectId(userId) })
      .populate('items.menuItemId')
      .populate('restaurantId')
      .exec();
    
    if (!cart) {
      return {
        userId: new Types.ObjectId(userId),
        items: [],
        subtotal: 0,
        tax: 0,
        serviceFee: 0,
        deliveryFee: 0,
        discount: 0,
        total: 0
      } as any;
    }
    return cart;
  }

  async addItem(userId: string, dto: AddToCartDto): Promise<CartDocumentType> {
    const menuItem = await this.menuItemModel.findById(dto.menuItemId);
    if (!menuItem) {
      throw new NotFoundException('Menu item not found');
    }

    const restaurantId = menuItem.restaurantId.toString();
    const restaurant = await this.restaurantModel.findById(restaurantId);
    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    let cart = await this.cartModel.findOne({ userId: new Types.ObjectId(userId) });

    if (cart) {
      if (cart.restaurantId.toString() !== restaurantId) {
        throw new BadRequestException('Cannot add items from different restaurants to the same cart. Clear cart first.');
      }
      
      const existingItemIndex = cart.items.findIndex(item => 
        item.menuItemId.toString() === dto.menuItemId &&
        JSON.stringify(item.variants) === JSON.stringify(dto.variants || []) &&
        JSON.stringify(item.addons) === JSON.stringify(dto.addons || [])
      );

      if (existingItemIndex > -1) {
        (cart.items as any[])[existingItemIndex].quantity += dto.quantity;
      } else {
        cart.items.push({
          menuItemId: new Types.ObjectId(dto.menuItemId),
          quantity: dto.quantity,
          price: menuItem.price,
          variants: dto.variants || [],
          addons: dto.addons || [],
        } as any);
      }
    } else {
      cart = new this.cartModel({
        userId: new Types.ObjectId(userId),
        restaurantId: new Types.ObjectId(restaurantId),
        items: [{
          menuItemId: new Types.ObjectId(dto.menuItemId),
          quantity: dto.quantity,
          price: menuItem.price,
          variants: dto.variants || [],
          addons: dto.addons || [],
        }]
      });
    }

    await this.calculateTotals(cart, restaurant);
    return cart.save();
  }

  async updateItem(userId: string, itemId: string, dto: UpdateCartItemDto): Promise<CartDocumentType> {
    const cart = await this.cartModel.findOne({ userId: new Types.ObjectId(userId) });
    if (!cart) throw new NotFoundException('Cart not found');

    const itemIndex = cart.items.findIndex(item => (item as any)._id.toString() === itemId);
    if (itemIndex === -1) throw new NotFoundException('Item not found in cart');

    (cart.items as any[])[itemIndex].quantity = dto.quantity;

    const restaurant = await this.restaurantModel.findById(cart.restaurantId);
    if (!restaurant) throw new NotFoundException('Restaurant not found');
    await this.calculateTotals(cart, restaurant);
    return cart.save();
  }

  async removeItem(userId: string, itemId: string): Promise<CartDocumentType> {
    const cart = await this.cartModel.findOne({ userId: new Types.ObjectId(userId) });
    if (!cart) throw new NotFoundException('Cart not found');

    cart.items = cart.items.filter(item => (item as any)._id.toString() !== itemId);

    if (cart.items.length === 0) {
      await this.cartModel.deleteOne({ _id: cart._id });
      return this.getCart(userId);
    }

    const restaurant = await this.restaurantModel.findById(cart.restaurantId);
    if (!restaurant) throw new NotFoundException('Restaurant not found');
    await this.calculateTotals(cart, restaurant);
    return cart.save();
  }

  async clearCart(userId: string): Promise<{ success: boolean }> {
    await this.cartModel.deleteOne({ userId: new Types.ObjectId(userId) });
    return { success: true };
  }

  private async calculateTotals(cart: any, restaurant: RestaurantDocumentType): Promise<void> {
    let subtotal = 0;
    
    const menuItemIds = (cart.items as any[]).map((item: any) => item.menuItemId);
    const menuItems = await this.menuItemModel.find({ _id: { $in: menuItemIds } });
    const menuItemsMap = new Map(menuItems.map(item => [item._id.toString(), item]));

    for (const item of cart.items) {
      const dbItem = menuItemsMap.get(item.menuItemId.toString());
      if (dbItem) {
        item.price = dbItem.price; 
        
        let extraPrice = 0;
        if (item.variants && Array.isArray(item.variants)) {
          extraPrice += item.variants.reduce((sum: number, v: any) => sum + (v.price || 0), 0);
        }
        if (item.addons && Array.isArray(item.addons)) {
          extraPrice += item.addons.reduce((sum: number, a: any) => sum + (a.price || 0), 0);
        }
        
        subtotal += (item.price + extraPrice) * item.quantity;
      }
    }

    cart.subtotal = subtotal;
    
    const taxRate = restaurant?.taxSettings?.taxRate || 0.08;
    cart.tax = subtotal * taxRate;
    cart.deliveryFee = restaurant?.deliveryFee || 0;
    cart.serviceFee = subtotal * 0.10; 
    cart.discount = 0;
    
    cart.total = cart.subtotal + cart.tax + cart.deliveryFee + cart.serviceFee - cart.discount;
  }
}
