import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { OrderStatus } from '@fooddash/types';

@Schema()
export class OrderItemModifier {
  @Prop({ required: true })
  groupId: string;

  @Prop({ required: true })
  optionId: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;
}

const OrderItemModifierSchema = SchemaFactory.createForClass(OrderItemModifier);

@Schema()
export class OrderItem {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'MenuItemDocument', required: true })
  menuItemId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  quantity: number;

  @Prop({ required: true })
  basePrice: number;

  @Prop({ type: [OrderItemModifierSchema], default: [] })
  selectedModifiers: OrderItemModifier[];
}

const OrderItemSchema = SchemaFactory.createForClass(OrderItem);

@Schema({ timestamps: true })
export class OrderDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  customerId: MongooseSchema.Types.ObjectId;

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
      'PENDING',
      'ACCEPTED',
      'PREPARING',
      'READY',
      'ASSIGNED',
      'ARRIVED_MERCHANT',
      'PICKED_UP',
      'ARRIVED_CUSTOMER',
      'DELIVERED',
      'CANCELLED',
    ],
    default: 'PENDING',
  })
  status: OrderStatus;

  @Prop({ required: true })
  subtotal: number;

  @Prop({ required: true })
  deliveryFee: number;

  @Prop({ default: 0 })
  tipAmount: number;

  @Prop({ default: 0 })
  discountAmount: number;

  @Prop({ required: true })
  total: number;

  @Prop({ required: true })
  deliveryAddress: string;

  @Prop({ required: true, type: String, enum: ['CARD', 'CASH', 'APPLE_PAY'] })
  paymentMethod: 'CARD' | 'CASH' | 'APPLE_PAY';

  @Prop()
  specialInstructions?: string;
}

export const OrderSchema = SchemaFactory.createForClass(OrderDocument);
export type OrderDocumentType = OrderDocument & Document;
