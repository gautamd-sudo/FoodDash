import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class RestaurantDocument extends Document {
  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: true })
  imageUrl: string;

  @Prop({ type: Number, default: 5.0 })
  rating: number;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop({ type: [Number], required: true })
  etaMinutes: number[];

  @Prop({ type: Number, required: true })
  deliveryFee: number;

  @Prop({ type: Number, required: true })
  commissionRate: number;

  @Prop({ type: String, required: true })
  address: string;

  @Prop({ type: { type: String, enum: ['Point'], default: 'Point' }, coordinates: { type: [Number], required: true } })
  location: {
    type: string;
    coordinates: number[]; // [lng, lat]
  };

  @Prop({ type: Boolean, default: true })
  isOpen: boolean;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  ownerId: MongooseSchema.Types.ObjectId;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument' }], default: [] })
  managers: MongooseSchema.Types.ObjectId[];

  @Prop({ type: String, enum: ['PENDING', 'APPROVED', 'REJECTED'], default: 'PENDING' })
  approvalStatus: string;

  @Prop({ type: Object, default: {} })
  businessHours: Record<string, { open: string; close: string; isClosed: boolean }>;

  @Prop({ type: Number, default: 5 })
  deliveryRadiusKm: number;

  @Prop({ type: [String], default: [] })
  cuisineTypes: string[];

  @Prop({ type: Object, default: { taxRate: 0, isTaxInclusive: false } })
  taxSettings: {
    taxRate: number;
    isTaxInclusive: boolean;
  };
}

export const RestaurantSchema = SchemaFactory.createForClass(RestaurantDocument);
RestaurantSchema.index({ location: '2dsphere' });
export type RestaurantDocumentType = RestaurantDocument & Document;
