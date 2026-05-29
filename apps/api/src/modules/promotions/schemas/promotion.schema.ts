import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class PromotionDocument extends Document {
  @Prop({ required: true, unique: true, index: true })
  code: string;

  @Prop({ required: true, type: String, enum: ['PERCENTAGE', 'FIXED'] })
  discountType: 'PERCENTAGE' | 'FIXED';

  @Prop({ required: true })
  value: number;

  @Prop({ required: true })
  expiresAt: Date;

  @Prop({ default: 0 })
  maxUses: number;

  @Prop({ default: 0 })
  currentUses: number;

  @Prop({ default: true })
  isActive: boolean;
}

export const PromotionSchema = SchemaFactory.createForClass(PromotionDocument);
export type PromotionDocumentType = PromotionDocument & Document;
