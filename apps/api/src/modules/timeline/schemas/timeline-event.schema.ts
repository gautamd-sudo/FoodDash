import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TimelineEventDocument = TimelineEvent & Document;

@Schema({ timestamps: true })
export class TimelineEvent {
  @Prop({ type: Types.ObjectId, required: true, ref: 'Order' })
  orderId: Types.ObjectId;

  @Prop({ type: String, required: true })
  eventName: string;

  @Prop({ type: String, required: true })
  description: string;

  @Prop({ type: Date, required: true, default: Date.now })
  timestamp: Date;

  @Prop({ type: Object, default: {} })
  metadata: Record<string, any>;
}

export const TimelineEventSchema = SchemaFactory.createForClass(TimelineEvent);
