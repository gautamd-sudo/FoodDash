import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class NotificationsListener {
  private readonly logger = new Logger(NotificationsListener.name);

  constructor(@InjectQueue('notifications') private notificationsQueue: Queue) {}

  @OnEvent('order.status.updated')
  async handleOrderStatusUpdated(payload: { orderId: string; userId: string; status: string; userEmail?: string }) {
    this.logger.log(`Queuing order.status.updated event for order ${payload.orderId}`);
    await this.notificationsQueue.add('order.status.updated', payload, {
      attempts: 3,
      backoff: { type: 'exponential', delay: 1000 },
    });
  }

  @OnEvent('promotion.created')
  async handlePromotionCreated(payload: { title: string; message: string; userIds: string[] }) {
    this.logger.log(`Queuing promotion.created event. Target users: ${payload.userIds.length}`);
    await this.notificationsQueue.add('promotion.created', payload, {
      attempts: 2,
    });
  }
}
