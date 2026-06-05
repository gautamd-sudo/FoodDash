import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema()
export class CartItem {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'MenuItemDocument', required: true })
  menuItemId: MongooseSchema.Types.ObjectId;

  @Prop({ type: Number, required: true, min: 1 })
  quantity: number;

  @Prop({ type: Number, required: true, min: 0 })
  price: number;

  @Prop({ type: [MongooseSchema.Types.Mixed], default: [] })
  variants: any[];

  @Prop({ type: [MongooseSchema.Types.Mixed], default: [] })
  addons: any[];
}

export const CartItemSchema = SchemaFactory.createForClass(CartItem);

@Schema({ timestamps: true })
export class CartDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true, unique: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'RestaurantDocument', required: true })
  restaurantId: MongooseSchema.Types.ObjectId;

  @Prop({ type: [CartItemSchema], default: [] })
  items: CartItem[];

  @Prop({ type: Number, required: true, min: 0, default: 0 })
  subtotal: number;

  @Prop({ type: Number, required: true, min: 0, default: 0 })
  tax: number;

  @Prop({ type: Number, required: true, min: 0, default: 0 })
  serviceFee: number;

  @Prop({ type: Number, required: true, min: 0, default: 0 })
  deliveryFee: number;

  @Prop({ type: Number, required: true, min: 0, default: 0 })
  discount: number;

  @Prop({ type: Number, required: true, min: 0, default: 0 })
  total: number;
}

export const CartSchema = SchemaFactory.createForClass(CartDocument);
export type CartDocumentType = CartDocument & Document;
