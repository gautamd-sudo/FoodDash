import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class RatingDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'OrderDocument', required: true })
  orderId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  customerId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true, type: String, enum: ['RESTAURANT', 'DRIVER'] })
  targetType: 'RESTAURANT' | 'DRIVER';

  @Prop({ type: MongooseSchema.Types.ObjectId, required: true })
  targetId: MongooseSchema.Types.ObjectId;

  @Prop({ type: Number, required: true, min: 1, max: 5 })
  score: number;

  @Prop({ type: String })
  comment?: string;

  @Prop({ type: String, enum: ['PUBLISHED', 'FLAGGED', 'HIDDEN'], default: 'PUBLISHED' })
  status: 'PUBLISHED' | 'FLAGGED' | 'HIDDEN';

  @Prop({ type: String })
  flagReason?: string;

  @Prop({ type: String })
  moderatorNotes?: string;
}

export const RatingSchema = SchemaFactory.createForClass(RatingDocument);
export type RatingDocumentType = RatingDocument & Document;
