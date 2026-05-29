import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class NotificationDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  body: string;

  @Prop({
    required: true,
    type: String,
    enum: ['INFO', 'ORDER_STATUS', 'PROMO', 'SYSTEM'],
    default: 'INFO',
  })
  type: 'INFO' | 'ORDER_STATUS' | 'PROMO' | 'SYSTEM';

  @Prop({ default: false })
  isRead: boolean;
}

export const NotificationSchema = SchemaFactory.createForClass(NotificationDocument);
export type NotificationDocumentType = NotificationDocument & Document;
