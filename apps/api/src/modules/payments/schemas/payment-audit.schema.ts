import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PaymentAuditDocumentType = PaymentAuditDocument & Document;

@Schema({ timestamps: true })
export class PaymentAuditDocument extends Document {
  @Prop({ type: String, required: true })
  referenceId: string;

  @Prop({ type: String, required: true, enum: ['WEBHOOK_RECEIVED', 'API_REQUEST', 'API_ERROR'] })
  eventType: string;

  @Prop({ type: String, required: true })
  provider: string;

  @Prop({ type: Object })
  payload: Record<string, any>;

  @Prop({ type: String })
  ipAddress?: string;

  @Prop({ type: Boolean, default: true })
  processedSuccessfully: boolean;

  @Prop({ type: String })
  errorMessage?: string;
}

export const PaymentAuditSchema = SchemaFactory.createForClass(PaymentAuditDocument);
