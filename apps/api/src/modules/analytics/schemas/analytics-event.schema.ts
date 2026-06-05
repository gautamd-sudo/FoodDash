import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class AnalyticsEventDocument extends Document {
  @Prop({ type: String, required: true, index: true })
  eventName: string; // e.g., 'USER_SIGNUP', 'ADD_TO_CART', 'CHECKOUT_START', 'ORDER_COMPLETED', 'PROMO_APPLIED', 'REFERRAL_SUCCESS'

  @Prop({ type: Types.ObjectId, ref: 'User', index: true })
  userId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Tenant', index: true })
  tenantId?: Types.ObjectId;

  @Prop({ type: String, index: true })
  sessionId?: string;

  @Prop({ type: String })
  platform?: string; // 'iOS', 'Android', 'Web'

  @Prop({ type: Object })
  metadata?: Record<string, any>; // Flexible payload for event specific data (e.g., cart value, promo code used)

  @Prop({ type: Date, default: Date.now, index: true })
  createdAt: Date;
}

export const AnalyticsEventSchema = SchemaFactory.createForClass(AnalyticsEventDocument);

// Compound index for funnel analysis
AnalyticsEventSchema.index({ eventName: 1, createdAt: -1 });
AnalyticsEventSchema.index({ userId: 1, eventName: 1 });
