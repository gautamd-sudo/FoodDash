import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class RestaurantDocument extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  imageUrl: string;

  @Prop({ default: 5.0 })
  rating: number;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop({ type: [Number], required: true })
  etaMinutes: number[];

  @Prop({ required: true })
  deliveryFee: number;

  @Prop({ required: true })
  commissionRate: number;

  @Prop({ required: true })
  address: string;

  @Prop({ default: true })
  isOpen: boolean;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  ownerId: MongooseSchema.Types.ObjectId;
}

export const RestaurantSchema = SchemaFactory.createForClass(RestaurantDocument);
export type RestaurantDocumentType = RestaurantDocument & Document;
