import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type PaymentTransactionDocumentType = PaymentTransactionDocument & Document;

@Schema({ timestamps: true })
export class PaymentTransactionDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'PaymentIntentDocument', required: true })
  paymentIntentId: MongooseSchema.Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'OrderDocument', required: true })
  orderId: MongooseSchema.Types.ObjectId;

  @Prop({ type: String, required: true, enum: ['CHARGE', 'REFUND', 'PARTIAL_REFUND', 'DISPUTE'] })
  type: string;

  @Prop({ type: String, required: true })
  providerTransactionId: string;

  @Prop({ type: Number, required: true })
  amount: number;

  @Prop({ type: String, required: true, default: 'USD' })
  currency: string;

  @Prop({ type: String, enum: ['PENDING', 'COMPLETED', 'FAILED'], default: 'PENDING' })
  status: string;

  @Prop({ type: Number })
  feeAssessed?: number;

  @Prop({ type: Number })
  netAmount?: number;

  @Prop({ type: String })
  receiptUrl?: string;
}

export const PaymentTransactionSchema = SchemaFactory.createForClass(PaymentTransactionDocument);
