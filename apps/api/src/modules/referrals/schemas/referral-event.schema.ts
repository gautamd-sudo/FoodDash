import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type ReferralEventDocumentType = ReferralEventDocument & Document;

export enum ReferralStatus {
  PENDING = 'PENDING', // Registered but no order placed yet
  COMPLETED = 'COMPLETED', // Reward issued
}

export enum RewardType {
  ACCOUNT_CREDIT = 'ACCOUNT_CREDIT',
  DISCOUNT_COUPON = 'DISCOUNT_COUPON',
}

@Schema({ timestamps: true })
export class ReferralEventDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  referrerId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  referredUserId: MongooseSchema.Types.ObjectId;

  @Prop({ type: String, enum: ReferralStatus, default: ReferralStatus.PENDING })
  status: ReferralStatus;

  @Prop({ type: String, enum: RewardType, required: true })
  rewardType: RewardType;

  @Prop({ type: Number, required: true })
  rewardValue: number; // e.g. 10 for $10 credit

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'OrderDocument' })
  qualifyingOrderId?: MongooseSchema.Types.ObjectId;
}

export const ReferralEventSchema = SchemaFactory.createForClass(ReferralEventDocument);
