import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Inject, Logger } from '@nestjs/common';
import { ReferralsService } from './referrals.service';

@Processor('referrals')
export class ReferralsProcessor extends WorkerHost {
  private readonly logger = new Logger(ReferralsProcessor.name);

  constructor(@Inject(ReferralsService) private readonly referralsService: ReferralsService) {
    super();
  }

  async process(job: Job<any, any, string>): Promise<any> {
    this.logger.log(`Processing job ${job.id} of type ${job.name}`);

    try {
      if (job.name === 'user.registered') {
        const payload = job.data;
        if (payload.referralCode) {
          await this.referralsService.processReferralCodeOnSignup(payload.userId, payload.referralCode);
        }
      } else if (job.name === 'order.status.updated') {
        const payload = job.data;
        if (payload.status === 'DELIVERED') {
          if (payload.metadata && payload.metadata.userId) {
            await this.referralsService.checkAndFulfillReferral(payload.metadata.userId, payload.orderId);
          }
        }
      }
    } catch (error: any) {
      this.logger.error(`Failed to process referral job ${job.name}: ${error.message}`);
      throw error; // Let BullMQ retry
    }
  }
}
