import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class NotificationDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ type: String, required: true })
  title: string;

  @Prop({ type: String, required: true })
  message: string;

  @Prop({
    required: true,
    type: String,
    enum: ['IN_APP', 'EMAIL', 'PUSH'],
    default: 'IN_APP',
  })
  type: 'IN_APP' | 'EMAIL' | 'PUSH';

  @Prop({ type: Boolean, default: false })
  isRead: boolean;
}

export const NotificationSchema = SchemaFactory.createForClass(NotificationDocument);
export type NotificationDocumentType = NotificationDocument & Document;
