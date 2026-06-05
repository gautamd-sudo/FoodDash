import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type FraudLogDocumentType = FraudLog & Document;

export enum FraudSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

@Schema({ timestamps: true })
export class FraudLog {
  @Prop({ required: true, type: String })
  fraudType: string; // e.g., 'PROMO_ABUSE', 'REFERRAL_ABUSE', 'PAYMENT_FRAUD', 'RATE_LIMIT'

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: string;

  @Prop({ required: true, enum: FraudSeverity, type: String })
  severity: FraudSeverity;

  @Prop({ type: Object, default: {} })
  metadata: any; // Extra contextual info (e.g., promoCode, ipAddress)

  @Prop({ default: false, type: Boolean })
  resolved: boolean;
}

export const FraudLogSchema = SchemaFactory.createForClass(FraudLog);
