import { Injectable, NotFoundException, BadRequestException, Inject } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { OrderDocument, OrderDocumentType } from './schemas/order.schema';
import { OrderStatus } from '@fooddash/types';
import { CartsService } from '../carts/carts.service';
import { CheckoutService } from '../checkout/checkout.service';
import { AddressesService } from '../addresses/addresses.service';
import { OrdersGateway } from './orders.gateway';
import { RedisService } from '../../shared/redis/redis.service';
import { PromotionsService } from '../promotions/promotions.service';
import { WalletService } from '../wallet/wallet.service';
import { WalletTransactionReason } from '../wallet/schemas/wallet-transaction.schema';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(OrderDocument.name) private orderModel: Model<OrderDocumentType>,
    @Inject(CartsService) private cartsService: CartsService,
    @Inject(CheckoutService) private checkoutService: CheckoutService,
    @Inject(AddressesService) private addressesService: AddressesService,
    @Inject(OrdersGateway) private ordersGateway: OrdersGateway,
    @Inject(EventEmitter2) private eventEmitter: EventEmitter2,
    @Inject(RedisService) private redisService: RedisService,
    @Inject(PromotionsService) private promotionsService: PromotionsService,
    @Inject(WalletService) private walletService: WalletService,
  ) {}

  async updatePaymentStatus(orderId: string, paymentStatus: string): Promise<OrderDocumentType> {
    const order = await this.orderModel.findById(orderId).exec();
    if (!order) {
      throw new NotFoundException(`Order with ID ${orderId} not found`);
    }

    order.paymentStatus = paymentStatus;
    return order.save();
  }

  async createOrder(userId: string, addressId: string, promoCode?: string, useWallet: boolean = false): Promise<OrderDocumentType> {
    const address = await this.addressesService.findOne(userId, addressId);
    if (!address) {
      throw new NotFoundException('Address not found');
    }

    const { summary, cart } = await this.checkoutService.previewCheckout(userId, { addressId, promoCode, useWallet });
    
    if (!cart || !cart.items || cart.items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    const items = cart.items.map((item: any) => {
      const menuItemName = item.menuItemId?.name || 'Unknown Item';
      
      const selectedModifiers: any[] = [];
      if (item.variants) {
        item.variants.forEach((v: any) => {
          selectedModifiers.push({
            groupId: v.groupId || 'variant',
            optionId: v.optionId || 'option',
            name: v.name || 'Variant',
            price: v.price || 0,
          });
        });
      }
      if (item.addons) {
        item.addons.forEach((a: any) => {
          selectedModifiers.push({
            groupId: a.groupId || 'addon',
            optionId: a.optionId || 'option',
            name: a.name || 'Addon',
            price: a.price || 0,
          });
        });
      }

      return {
        menuItemId: item.menuItemId?._id ? item.menuItemId._id.toString() : item.menuItemId.toString(),
        name: menuItemName,
        quantity: item.quantity,
        basePrice: item.price,
        selectedModifiers,
      };
    });

    const deliveryAddress = {
      line1: (address as any).addressLine1 || (address as any).line1 || '',
      line2: (address as any).addressLine2 || (address as any).line2 || '',
      city: (address as any).city || '',
      state: (address as any).state || '',
      zip: (address as any).zipCode || (address as any).zip || '',
      lat: (address as any).location?.lat,
      lng: (address as any).location?.lng,
    };

    const newOrder = new this.orderModel({
      userId: new Types.ObjectId(userId),
      restaurantId: cart.restaurantId,
      items,
      status: 'PLACED',
      transitions: [{ status: 'PLACED', timestamp: new Date() }],
      subtotal: summary.subtotal,
      taxes: summary.tax,
      deliveryFee: summary.deliveryFee,
      serviceFee: summary.serviceFee,
      discount: summary.discount,
      total: summary.total,
      deliveryAddress,
      paymentStatus: summary.total === 0 ? 'PAID' : 'PENDING',
    });

    const savedOrder = await newOrder.save();

    if (summary.walletDiscount > 0) {
      await this.walletService.deductFunds(
        userId,
        summary.walletDiscount,
        WalletTransactionReason.ORDER_PAYMENT,
        `Payment for Order #${savedOrder._id}`,
        savedOrder._id.toString()
      );
    }
    
    if (promoCode && summary.discount > 0) {
      // Re-validate and fetch the promotion ID to record usage
      try {
        const validation = await this.promotionsService.validatePromoCode(
          promoCode,
          userId,
          cart.restaurantId.toString(),
          summary.subtotal,
          summary.deliveryFee
        );
        if (validation.isValid && validation.promotion) {
          await this.promotionsService.recordUsage(
            validation.promotion._id.toString(),
            userId,
            savedOrder._id.toString(),
            validation.discountAmount
          );
        }
      } catch (e) {
        // Ignore errors, checkout service already validated it, so this shouldn't fail.
      }
    }
    
    await this.cartsService.clearCart(userId);
    
    this.ordersGateway.emitNewOrder(savedOrder.restaurantId.toString(), savedOrder);

    this.eventEmitter.emit('order.status.updated', {
      orderId: savedOrder._id.toString(),
      status: 'PLACED',
      metadata: { restaurantId: savedOrder.restaurantId.toString() }
    });

    return savedOrder;
  }

  async updateOrderStatus(id: string, status: OrderStatus, estimatedPrepTime?: number): Promise<OrderDocumentType> {
    const order = await this.orderModel.findById(id);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    
    order.status = status;
    if (status === 'PREPARING' && estimatedPrepTime) {
      order.estimatedPrepTime = estimatedPrepTime;
      order.preparationStartTime = new Date();
    }
    order.transitions.push({ status, timestamp: new Date() });
    
    const savedOrder = await order.save();
    this.ordersGateway.emitOrderStatusUpdated(savedOrder.restaurantId.toString(), savedOrder);
    
    this.eventEmitter.emit('order.status.updated', {
      orderId: savedOrder._id.toString(),
      status: status,
      metadata: { 
        restaurantId: savedOrder.restaurantId.toString(),
        userId: savedOrder.userId.toString()
      }
    });
    
    return savedOrder;
  }

  async findAll(
    filters: { userId?: string; restaurantId?: string; driverId?: string; type?: 'current' | 'past'; search?: string },
    pagination?: { page: number; limit: number }
  ): Promise<{ data: any[]; total: number; page: number; pages: number }> {
    const query: any = {};
    if (filters.userId) query.userId = new Types.ObjectId(filters.userId);
    if (filters.restaurantId) query.restaurantId = new Types.ObjectId(filters.restaurantId);
    if (filters.driverId) query.driverId = new Types.ObjectId(filters.driverId);
    
    if (filters.type === 'current') {
      query.status = { $in: ['PLACED', 'CONFIRMED', 'PREPARING', 'READY_FOR_PICKUP', 'PICKED_UP', 'ON_THE_WAY'] };
    } else if (filters.type === 'past') {
      query.status = { $in: ['DELIVERED', 'CANCELLED'] };
    }

    const page = pagination?.page || 1;
    const limit = pagination?.limit || 10;
    const skip = (page - 1) * limit;

    const aggregatePipeline: any[] = [];
    aggregatePipeline.push({ $match: query });

    if (filters.search) {
      aggregatePipeline.push({
        $lookup: {
          from: 'restaurants',
          localField: 'restaurantId',
          foreignField: '_id',
          as: 'restaurant'
        }
      });
      const searchRegex = new RegExp(filters.search, 'i');
      aggregatePipeline.push({
        $match: {
          $or: [
            { 'items.name': { $regex: searchRegex } },
            { 'restaurant.name': { $regex: searchRegex } }
          ]
        }
      });
      aggregatePipeline.push({
        $project: {
          restaurant: 0
        }
      });
    }

    const countPipeline = [...aggregatePipeline, { $count: 'total' }];
    const countResult = await this.orderModel.aggregate(countPipeline).exec();
    const total = countResult.length > 0 ? countResult[0].total : 0;
    const pages = Math.ceil(total / limit);

    aggregatePipeline.push({ $sort: { createdAt: -1 } });
    aggregatePipeline.push({ $skip: skip });
    aggregatePipeline.push({ $limit: limit });
    
    const data = await this.orderModel.aggregate(aggregatePipeline).exec();

    return {
      data,
      total,
      page,
      pages
    };
  }

  async findById(id: string): Promise<any> {
    const order = await this.orderModel.findById(id).populate('driverId', 'firstName lastName phone vehicle').lean().exec();
    if (!order) return null;

    if (order.driverId) {
      // Fetch real-time driver location from Redis
      const driverId = (order.driverId as any)._id.toString();
      const locationStr = await this.redisService.get(`driver:${driverId}:location`);
      if (locationStr) {
        try {
          (order.driverId as any).location = JSON.parse(locationStr);
        } catch (e) {
          // Ignore parse errors
        }
      }
    }
    return order;
  }

  async reorder(userId: string, orderId: string) {
    const order = await this.orderModel.findById(orderId);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    if (order.userId.toString() !== userId) {
      throw new BadRequestException('Order does not belong to you');
    }

    const cart = await this.cartsService.getCart(userId);
    if (cart && cart.items && cart.items.length > 0) {
      if ((cart as any).restaurantId?.toString() !== order.restaurantId.toString()) {
        await this.cartsService.clearCart(userId);
      }
    }

    for (const item of order.items) {
      const variants = item.selectedModifiers
        .filter((m: any) => m.groupId === 'variant')
        .map((m: any) => ({ groupId: m.groupId, optionId: m.optionId, name: m.name, price: m.price }));
      
      const addons = item.selectedModifiers
        .filter((m: any) => m.groupId === 'addon')
        .map((m: any) => ({ groupId: m.groupId, optionId: m.optionId, name: m.name, price: m.price }));
      
      await this.cartsService.addItem(userId, {
        menuItemId: item.menuItemId.toString(),
        quantity: item.quantity,
        variants,
        addons,
      } as any);
    }

    return this.cartsService.getCart(userId);
  }
}
