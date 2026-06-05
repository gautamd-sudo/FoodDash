import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type PaymentIntentDocumentType = PaymentIntentDocument & Document;

@Schema({ timestamps: true })
export class PaymentIntentDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'OrderDocument', required: true })
  orderId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ type: String, required: true, enum: ['STRIPE', 'RAZORPAY'] })
  provider: string;

  @Prop({ type: String, required: true, unique: true })
  providerIntentId: string;

  @Prop({ type: Number, required: true })
  amount: number;

  @Prop({ type: String, required: true, default: 'USD' })
  currency: string;

  @Prop({
    type: String,
    enum: ['REQUIRES_PAYMENT_METHOD', 'PROCESSING', 'SUCCEEDED', 'FAILED', 'CANCELED'],
    default: 'REQUIRES_PAYMENT_METHOD'
  })
  status: string;

  @Prop({ type: String })
  clientSecret?: string;

  @Prop({ type: Object })
  metadata?: Record<string, any>;
}

export const PaymentIntentSchema = SchemaFactory.createForClass(PaymentIntentDocument);
