import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Inject, Logger } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@Processor('notifications')
export class NotificationsProcessor extends WorkerHost {
  private readonly logger = new Logger(NotificationsProcessor.name);

  constructor(@Inject(NotificationsService) private readonly notificationsService: NotificationsService) {
    super();
  }

  async process(job: Job<any, any, string>): Promise<any> {
    this.logger.log(`Processing job ${job.id} of type ${job.name}`);

    if (job.name === 'order.status.updated') {
      const payload = job.data;
      let title = '';
      let message = '';

      switch (payload.status) {
        case 'PLACED':
          title = 'Order Created';
          message = `Your order #${payload.orderId} has been successfully placed.`;
          break;
        case 'CONFIRMED':
          title = 'Order Accepted';
          message = `Your order #${payload.orderId} has been accepted by the restaurant.`;
          break;
        case 'DRIVER_ASSIGNED':
          title = 'Driver Assigned';
          message = `A driver has been assigned to your order #${payload.orderId}.`;
          break;
        case 'DRIVER_ARRIVING':
          title = 'Driver Arriving';
          message = `Your driver is arriving soon with your order #${payload.orderId}!`;
          break;
        case 'CANCELLED':
          title = 'Order Rejected';
          message = `Unfortunately, your order #${payload.orderId} has been cancelled.`;
          break;
        case 'READY_FOR_PICKUP':
          title = 'Order Ready';
          message = `Your order #${payload.orderId} is ready for pickup!`;
          break;
        case 'ON_THE_WAY':
          title = 'Order On The Way';
          message = `Your order #${payload.orderId} is on the way!`;
          break;
        case 'DELIVERED':
          title = 'Order Delivered';
          message = `Your order #${payload.orderId} has been delivered. Enjoy your food!`;
          break;
        default:
          return;
      }

      try {
        await this.notificationsService.sendInApp(payload.userId, title, message);
        await this.notificationsService.sendPush(payload.userId, title, message);
        const email = payload.userEmail || `user_${payload.userId}@example.com`;
        await this.notificationsService.sendEmail(payload.userId, title, message, email);
      } catch (error: any) {
        this.logger.error(`Failed to process notifications for order ${payload.orderId}: ${error.message}`);
        throw error; // Let BullMQ retry
      }
    } else if (job.name === 'promotion.created') {
      const payload = job.data;
      for (const userId of payload.userIds) {
        try {
          await this.notificationsService.sendInApp(userId, payload.title, payload.message);
          await this.notificationsService.sendPush(userId, payload.title, payload.message, { type: 'PROMOTION' });
        } catch (error: any) {
          this.logger.error(`Failed to send promotion notification to user ${userId}: ${error.message}`);
        }
      }
    }
  }
}
