import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum WalletTransactionType {
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT',
}

export enum WalletTransactionReason {
  ADD_FUNDS = 'ADD_FUNDS',
  REFUND = 'REFUND',
  REFERRAL_REWARD = 'REFERRAL_REWARD',
  ORDER_PAYMENT = 'ORDER_PAYMENT',
  PROMO_CREDIT = 'PROMO_CREDIT',
}

@Schema({ timestamps: true })
export class WalletTransactionDocument extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  userId: Types.ObjectId;

  @Prop({ type: Number, required: true })
  amount: number;

  @Prop({ type: String, enum: Object.values(WalletTransactionType), required: true })
  type: WalletTransactionType;

  @Prop({ type: String, enum: Object.values(WalletTransactionReason), required: true })
  reason: WalletTransactionReason;

  @Prop({ type: String })
  description?: string;

  @Prop({ type: String })
  referenceId?: string; // e.g. orderId or paymentId

  @Prop({ type: Number, required: true })
  balanceAfter: number;
}

export const WalletTransactionSchema = SchemaFactory.createForClass(WalletTransactionDocument);
