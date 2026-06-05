import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FraudLog, FraudLogDocumentType, FraudSeverity } from './schemas/fraud-log.schema';

@Injectable()
export class FraudService {
  private readonly logger = new Logger(FraudService.name);

  constructor(
    @InjectModel(FraudLog.name) private fraudLogModel: Model<FraudLogDocumentType>,
  ) {}

  async checkPromoAbuse(userId: string, promoCode: string, usageCount: number): Promise<boolean> {
    if (usageCount > 3) { // Simple rule: Promo used > 3 times by same user is flagged
      await this.logFraudAttempt('PROMO_ABUSE', userId, FraudSeverity.MEDIUM, { promoCode, usageCount });
      return true; // flagged
    }
    return false;
  }

  async checkReferralAbuse(referrerId: string, refereeId: string, ipAddress: string): Promise<boolean> {
    // Simple rule: Same IP address for referrer and referee
    const isSameIp = false; // Mock evaluation: await this.usersService.checkIpMatch(referrerId, refereeId)
    if (isSameIp) {
      await this.logFraudAttempt('REFERRAL_ABUSE', referrerId, FraudSeverity.HIGH, { refereeId, ipAddress });
      return true;
    }
    return false;
  }

  async checkPaymentFraud(userId: string, amount: number, ipAddress: string): Promise<boolean> {
    if (amount > 50000) { // Large transactions flagged > $500
      await this.logFraudAttempt('PAYMENT_FRAUD', userId, FraudSeverity.CRITICAL, { amount, ipAddress });
      return true;
    }
    return false;
  }

  async logFraudAttempt(type: string, userId: string, severity: FraudSeverity, metadata: any) {
    this.logger.warn(`Fraud Attempt Logged: [${severity}] ${type} by User ${userId}`);
    const log = new this.fraudLogModel({ type, userId, severity, metadata });
    await log.save();
    
    if (severity === FraudSeverity.CRITICAL) {
      this.triggerAdminAlert(log);
    }
  }

  private triggerAdminAlert(log: FraudLogDocumentType) {
    this.logger.error(`CRITICAL FRAUD ALERT: ${JSON.stringify(log)}`);
    // Here we could publish an event or send an email/slack notification to Admins
  }

  async getRecentLogs(limit = 50) {
    return this.fraudLogModel.find().sort({ createdAt: -1 }).limit(limit).populate('userId', 'email name');
  }

  async resolveLog(logId: string) {
    return this.fraudLogModel.findByIdAndUpdate(logId, { resolved: true }, { new: true });
  }
}
