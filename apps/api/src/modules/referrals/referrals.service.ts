import { Injectable, NotFoundException, BadRequestException, Inject } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ReferralEventDocument, ReferralStatus, RewardType } from './schemas/referral-event.schema';
import { UserDocument, UserDocumentType } from '../users/schemas/user.schema';
import { PromotionsService } from '../promotions/promotions.service';
import { PromotionType } from '../promotions/schemas/promotion.schema';
import { WalletService } from '../wallet/wallet.service';
import { WalletTransactionReason } from '../wallet/schemas/wallet-transaction.schema';
import { FraudService } from '../fraud/fraud.service';

@Injectable()
export class ReferralsService {
  constructor(
    @InjectModel(ReferralEventDocument.name) private referralModel: Model<ReferralEventDocument>,
    @InjectModel(UserDocument.name) private userModel: Model<UserDocumentType>,
    @Inject(PromotionsService) private promotionsService: PromotionsService,
    @Inject(WalletService) private walletService: WalletService,
    @Inject(FraudService) private fraudService: FraudService
  ) {}

  async generateReferralCode(userId: string): Promise<string> {
    const user = await this.userModel.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    
    if (user.referralCode) {
      return user.referralCode;
    }

    const newCode = `FD${user.name.substring(0, 3).toUpperCase()}${Math.floor(1000 + Math.random() * 9000)}`;
    user.referralCode = newCode;
    await user.save();
    return newCode;
  }

  // Event Listeners have been moved to ReferralsListener using BullMQ

  async processReferralCodeOnSignup(referredUserId: string, referralCode: string) {
    const referrer = await this.userModel.findOne({ referralCode: referralCode.toUpperCase() });
    if (!referrer) throw new BadRequestException('Invalid referral code');

    const isAbuse = await this.fraudService.checkReferralAbuse(referrer.id.toString(), referredUserId, '127.0.0.1');
    if (isAbuse) {
      throw new BadRequestException('Referral flagged for policy violation');
    }

    await this.referralModel.create({
      referrerId: referrer._id,
      referredUserId: new Types.ObjectId(referredUserId),
      status: ReferralStatus.PENDING,
      rewardType: RewardType.ACCOUNT_CREDIT,
      rewardValue: 10,
    });
  }

  async checkAndFulfillReferral(referredUserId: string, qualifyingOrderId: string) {
    const pendingReferral = await this.referralModel.findOne({
      referredUserId: new Types.ObjectId(referredUserId),
      status: ReferralStatus.PENDING
    });

    if (!pendingReferral) return;

    // Fulfill reward
    if (pendingReferral.rewardType === RewardType.ACCOUNT_CREDIT) {
      await this.walletService.addFunds(
        pendingReferral.referrerId.toString(),
        pendingReferral.rewardValue,
        WalletTransactionReason.REFERRAL_REWARD,
        `Referral reward for inviting a friend`
      );
      // Also reward the new user
      await this.walletService.addFunds(
        pendingReferral.referredUserId.toString(),
        pendingReferral.rewardValue,
        WalletTransactionReason.REFERRAL_REWARD,
        `Welcome reward from referral`
      );
    } else if (pendingReferral.rewardType === RewardType.DISCOUNT_COUPON) {
      // Create a unique coupon for the referrer
      const referrer = await this.userModel.findById(pendingReferral.referrerId);
      if (referrer) {
        await this.promotionsService.create({
          code: `REF-${referrer.name.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
          title: 'Referral Bonus',
          type: PromotionType.FIXED_AMOUNT,
          value: pendingReferral.rewardValue,
          isActive: true,
          totalUsageLimit: 1,
          perUserLimit: 1,
        });
      }
    }

    pendingReferral.status = ReferralStatus.COMPLETED;
    pendingReferral.qualifyingOrderId = new Types.ObjectId(qualifyingOrderId) as any;
    await pendingReferral.save();
  }

  async getReferralStats(userId: string) {
    const user = await this.userModel.findById(userId);
    const code = user?.referralCode || await this.generateReferralCode(userId);

    const events = await this.referralModel.find({ referrerId: new Types.ObjectId(userId) }).populate('referredUserId', 'name');
    
    const pendingCount = events.filter(e => e.status === ReferralStatus.PENDING).length;
    const completedCount = events.filter(e => e.status === ReferralStatus.COMPLETED).length;
    const totalEarned = events.filter(e => e.status === ReferralStatus.COMPLETED).reduce((sum, e) => sum + e.rewardValue, 0);

    return {
      referralCode: code,
      creditBalance: user?.creditBalance || 0,
      pendingCount,
      completedCount,
      totalEarned,
      history: events.map(e => ({
        id: e._id,
        friendName: (e.referredUserId as any)?.name,
        status: e.status,
        reward: e.rewardValue,
        date: (e as any).createdAt

      }))
    };
  }

  async getAllAnalytics() {
    const totalReferrals = await this.referralModel.countDocuments();
    const completedReferrals = await this.referralModel.countDocuments({ status: ReferralStatus.COMPLETED });
    
    const events = await this.referralModel.find({ status: ReferralStatus.COMPLETED });
    const totalCreditsIssued = events.reduce((sum, e) => sum + e.rewardValue * 2, 0); // x2 because both parties get it in credit system

    return {
      totalReferrals,
      completedReferrals,
      conversionRate: totalReferrals ? Math.round((completedReferrals / totalReferrals) * 100) : 0,
      totalCreditsIssued
    };
  }
}
