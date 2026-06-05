import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { OnEvent } from '@nestjs/event-emitter';
import { TimelineEvent, TimelineEventDocument } from './schemas/timeline-event.schema';

@Injectable()
export class TimelineService {
  private readonly logger = new Logger(TimelineService.name);

  constructor(@InjectModel(TimelineEvent.name) private timelineEventModel: Model<TimelineEventDocument>,
  ) {}

  @OnEvent('order.status.updated')
  async handleOrderStatusUpdatedEvent(payload: { orderId: string; status: string; metadata?: any }) {
    const { orderId, status, metadata } = payload;
    let eventName = '';
    let description = '';

    switch (status) {
      case 'PLACED':
        eventName = 'ORDER_PLACED';
        description = 'Order has been placed successfully.';
        break;
      case 'ACCEPTED':
        eventName = 'RESTAURANT_ACCEPTED';
        description = 'Restaurant has accepted the order.';
        break;
      case 'PREPARING':
        eventName = 'PREPARING';
        description = 'Restaurant is preparing the food.';
        break;
      case 'READY_FOR_PICKUP':
        eventName = 'READY_FOR_PICKUP';
        description = 'Order is ready for pickup.';
        break;
      case 'DRIVER_ASSIGNED':
        eventName = 'DRIVER_ASSIGNED';
        description = 'Driver has been assigned to your order.';
        break;
      case 'PICKED_UP':
        eventName = 'PICKED_UP';
        description = 'Driver has picked up the order.';
        break;
      case 'DELIVERED':
        eventName = 'DELIVERED';
        description = 'Order has been delivered.';
        break;
      case 'CANCELLED':
        eventName = 'CANCELLED';
        description = 'Order has been cancelled.';
        break;
      default:
        eventName = `STATUS_${status}`;
        description = `Order status updated to ${status}.`;
        break;
    }

    try {
      const newEvent = new this.timelineEventModel({
        orderId: new Types.ObjectId(orderId),
        eventName,
        description,
        timestamp: new Date(),
        metadata: metadata || {},
      });
      await newEvent.save();
      this.logger.log(`Timeline event saved for order ${orderId}: ${eventName}`);
    } catch (error) {
      this.logger.error(`Failed to save timeline event for order ${orderId}`, error);
    }
  }

  async getEventsForOrder(orderId: string): Promise<TimelineEventDocument[]> {
    return this.timelineEventModel
      .find({ orderId: new Types.ObjectId(orderId) })
      .sort({ timestamp: 1 })
      .exec();
  }
}
