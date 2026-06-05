import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

export interface EmailJobData {
  to: string;
  templateName: string;
  context: any;
  subject: string;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(@InjectQueue('email') private emailQueue: Queue) {}

  async sendWelcomeEmail(to: string, name: string) {
    await this.queueEmail({
      to,
      subject: 'Welcome to FoodDash!',
      templateName: 'welcome',
      context: { name },
    });
  }

  async sendPasswordReset(to: string, resetLink: string) {
    await this.queueEmail({
      to,
      subject: 'Password Reset Request',
      templateName: 'password-reset',
      context: { resetLink },
    });
  }

  async sendOrderConfirmation(to: string, orderDetails: any) {
    await this.queueEmail({
      to,
      subject: `Order Confirmation #${orderDetails.orderId}`,
      templateName: 'order-confirmation',
      context: { orderDetails },
    });
  }

  async sendPaymentReceipt(to: string, paymentDetails: any) {
    await this.queueEmail({
      to,
      subject: `Payment Receipt for Order #${paymentDetails.orderId}`,
      templateName: 'payment-receipt',
      context: { paymentDetails },
    });
  }

  async sendReferralInvite(to: string, referrerName: string, referralCode: string) {
    await this.queueEmail({
      to,
      subject: `${referrerName} invited you to FoodDash!`,
      templateName: 'referral-invite',
      context: { referrerName, referralCode },
    });
  }

  private async queueEmail(jobData: EmailJobData) {
    // Add to BullMQ with retry logic
    await this.emailQueue.add('send-email', jobData, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 5000, // 5 seconds, 25s, 125s
      },
    });
    this.logger.log(`Queued ${jobData.templateName} email for ${jobData.to}`);
  }
}
