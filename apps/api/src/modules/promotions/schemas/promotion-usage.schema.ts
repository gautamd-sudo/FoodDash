import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type PromotionUsageDocumentType = PromotionUsageDocument & Document;

@Schema({ timestamps: true })
export class PromotionUsageDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'PromotionDocument', required: true })
  promotionId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'OrderDocument', required: true })
  orderId: MongooseSchema.Types.ObjectId;

  @Prop({ type: Number, required: true })
  discountApplied: number;
}

export const PromotionUsageSchema = SchemaFactory.createForClass(PromotionUsageDocument);
