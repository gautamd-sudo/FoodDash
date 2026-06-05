import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type PromotionDocumentType = PromotionDocument & Document;

export enum PromotionType {
  FIXED_AMOUNT = 'FIXED_AMOUNT',
  PERCENTAGE = 'PERCENTAGE',
  FREE_DELIVERY = 'FREE_DELIVERY',
}

@Schema({ timestamps: true })
export class PromotionDocument extends Document {
  @Prop({ type: String, required: true, unique: true, uppercase: true })
  code: string;

  @Prop({ type: String, required: true })
  title: string;

  @Prop({ type: String })
  description?: string;

  @Prop({ type: String, enum: PromotionType, required: true })
  type: PromotionType;

  @Prop({ type: Number, required: true })
  value: number; // For PERCENTAGE it's 1-100, for FIXED_AMOUNT it's the currency amount. For FREE_DELIVERY it's ignored or 0.

  @Prop({ type: Boolean, default: true })
  isActive: boolean;

  // Rules
  @Prop({ type: Number, default: 0 })
  minOrderAmount: number;

  @Prop({ type: Number })
  maxDiscount?: number; // Caps the discount amount for PERCENTAGE type

  @Prop({ type: Date })
  expiryDate?: Date;

  @Prop({ type: Date })
  startDate?: Date;

  // Limits
  @Prop({ type: Number })
  totalUsageLimit?: number;

  @Prop({ type: Number, default: 0 })
  currentUsageCount: number;

  @Prop({ type: Number })
  perUserLimit?: number; // How many times a single user can use it

  // Restaurant Specifics
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'RestaurantDocument' })
  restaurantId?: MongooseSchema.Types.ObjectId;
}

export const PromotionSchema = SchemaFactory.createForClass(PromotionDocument);
