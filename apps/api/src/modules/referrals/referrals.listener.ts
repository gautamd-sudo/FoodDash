import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class ReferralsListener {
  private readonly logger = new Logger(ReferralsListener.name);

  constructor(@InjectQueue('referrals') private referralsQueue: Queue) {}

  @OnEvent('user.registered')
  async handleUserRegistered(payload: { userId: string; referralCode?: string }) {
    if (payload.referralCode) {
      this.logger.log(`Queuing user.registered event for user ${payload.userId}`);
      await this.referralsQueue.add('user.registered', payload, {
        attempts: 3,
        backoff: { type: 'exponential', delay: 1000 },
      });
    }
  }

  @OnEvent('order.status.updated')
  async handleOrderUpdated(payload: { orderId: string; status: string; metadata: { userId: string } }) {
    if (payload.status === 'DELIVERED') {
      this.logger.log(`Queuing order.status.updated event for referral check on order ${payload.orderId}`);
      await this.referralsQueue.add('order.status.updated', payload, {
        attempts: 3,
        backoff: { type: 'exponential', delay: 1000 },
      });
    }
  }
}
