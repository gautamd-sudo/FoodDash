import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { OrderStatus } from '@fooddash/types';

@Schema()
export class OrderItemModifier {
  @Prop({ type: String, required: true })
  groupId: string;

  @Prop({ type: String, required: true })
  optionId: string;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: Number, required: true })
  price: number;
}
const OrderItemModifierSchema = SchemaFactory.createForClass(OrderItemModifier);

@Schema()
export class OrderItem {
  @Prop({ type: String, required: true })
  menuItemId: string;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: Number, required: true })
  quantity: number;

  @Prop({ type: Number, required: true })
  basePrice: number;

  @Prop({ type: [OrderItemModifierSchema], default: [] })
  selectedModifiers: OrderItemModifier[];
}
const OrderItemSchema = SchemaFactory.createForClass(OrderItem);

@Schema()
export class OrderTransition {
  @Prop({ required: true, type: String })
  status: OrderStatus;

  @Prop({ type: Date, required: true, default: Date.now })
  timestamp: Date;
}
const OrderTransitionSchema = SchemaFactory.createForClass(OrderTransition);

@Schema()
export class DeliveryAddress {
  @Prop({ type: String, required: true })
  line1: string;

  @Prop({ type: String })
  line2?: string;

  @Prop({ type: String, required: true })
  city: string;

  @Prop({ type: String, required: true })
  state: string;

  @Prop({ type: String, required: true })
  zip: string;

  @Prop({ type: Number })
  lat?: number;

  @Prop({ type: Number })
  lng?: number;
}
const DeliveryAddressSchema = SchemaFactory.createForClass(DeliveryAddress);

@Schema({ timestamps: true })
export class OrderDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'RestaurantDocument', required: true })
  restaurantId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: false })
  driverId?: MongooseSchema.Types.ObjectId;

  @Prop({ type: [OrderItemSchema], required: true })
  items: OrderItem[];

  @Prop({
    required: true,
    type: String,
    enum: [
      'PLACED',
      'CONFIRMED',
      'PREPARING',
      'READY_FOR_PICKUP',
      'PICKED_UP',
      'ON_THE_WAY',
      'DELIVERED',
      'CANCELLED',
    ],
    default: 'PLACED',
  })
  status: OrderStatus;

  @Prop({ type: [OrderTransitionSchema], default: [] })
  transitions: OrderTransition[];

  @Prop({ type: Number, required: true })
  subtotal: number;

  @Prop({ type: Number, required: true })
  taxes: number;

  @Prop({ type: Number, required: true })
  deliveryFee: number;

  @Prop({ type: Number, required: true })
  serviceFee: number;

  @Prop({ type: Number, default: 0 })
  discount: number;

  @Prop({ type: Number, required: true })
  total: number;

  @Prop({ type: DeliveryAddressSchema, required: true })
  deliveryAddress: DeliveryAddress;

  @Prop({ required: true, type: String, enum: ['PENDING', 'PAID', 'FAILED', 'REFUNDED'], default: 'PENDING' })
  paymentStatus: string;

  @Prop({ type: Number, required: false })
  estimatedPrepTime?: number;

  @Prop({ type: Date, required: false })
  preparationStartTime?: Date;
}

export const OrderSchema = SchemaFactory.createForClass(OrderDocument);

// Performance Indexes
OrderSchema.index({ restaurantId: 1, createdAt: -1 });
OrderSchema.index({ customerId: 1, createdAt: -1 });
OrderSchema.index({ driverId: 1, status: 1 });
OrderSchema.index({ status: 1 });
export type OrderDocumentType = OrderDocument & Document;
