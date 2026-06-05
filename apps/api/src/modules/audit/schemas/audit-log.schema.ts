import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AuditLogDocumentType = AuditLog & Document;

@Schema({ timestamps: true })
export class AuditLog {
  @Prop({ type: Types.ObjectId, ref: 'User' })
  userId?: string;

  @Prop({ type: String })
  role?: string;

  @Prop({ required: true, type: String })
  action: string; // e.g., 'CREATE_ORDER', 'UPDATE_PROFILE'

  @Prop({ required: true, type: String })
  method: string; // HTTP Method

  @Prop({ required: true, type: String })
  url: string;

  @Prop({ type: String })
  ipAddress: string;

  @Prop({ type: String })
  userAgent: string;

  @Prop({ type: Object })
  requestBody: any;

  @Prop({ type: Number })
  statusCode: number;

  @Prop({ type: Object })
  responseBody?: any;

  // TTL index for Retention Policy: Automatically delete logs older than 90 days
  @Prop({ default: Date.now, expires: '90d', type: Date })
  createdAt: Date;
}

export const AuditLogSchema = SchemaFactory.createForClass(AuditLog);
