import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class PaymentDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'OrderDocument', required: true })
  orderId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true, type: String, enum: ['CARD', 'CASH', 'APPLE_PAY'] })
  paymentMethod: 'CARD' | 'CASH' | 'APPLE_PAY';

  @Prop()
  transactionId?: string;

  @Prop({
    required: true,
    type: String,
    enum: ['PENDING', 'COMPLETED', 'FAILED', 'REFUNDED'],
    default: 'PENDING',
  })
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
}

export const PaymentSchema = SchemaFactory.createForClass(PaymentDocument);
export type PaymentDocumentType = PaymentDocument & Document;
