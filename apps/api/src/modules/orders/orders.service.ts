import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderDocument } from './schemas/order.schema';
import { OrderStatus } from '@fooddash/types';

@Injectable()
export class OrdersService {
  constructor(@InjectModel(OrderDocument.name) private orderModel: Model<OrderDocument>) {}

  async findAll(): Promise<OrderDocument[]> {
    return this.orderModel.find().exec();
  }

  async findById(id: string): Promise<OrderDocument | null> {
    return this.orderModel.findById(id).exec();
  }

  async findByCustomer(customerId: string): Promise<OrderDocument[]> {
    return this.orderModel.find({ customerId }).exec();
  }

  async findByRestaurant(restaurantId: string): Promise<OrderDocument[]> {
    return this.orderModel.find({ restaurantId }).exec();
  }

  async create(customerId: string, createDto: any): Promise<OrderDocument> {
    const newOrder = new this.orderModel({
      ...createDto,
      customerId,
      status: 'PENDING',
    });
    return newOrder.save();
  }

  async updateStatus(id: string, status: OrderStatus): Promise<OrderDocument | null> {
    return this.orderModel.findByIdAndUpdate(id, { status }, { new: true }).exec();
  }

  async assignDriver(id: string, driverId: string): Promise<OrderDocument | null> {
    return this.orderModel
      .findByIdAndUpdate(id, { driverId, status: 'ASSIGNED' }, { new: true })
      .exec();
  }
}
