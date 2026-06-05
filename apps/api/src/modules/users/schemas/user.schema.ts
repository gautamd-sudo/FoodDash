import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Role, UserStatus } from '@fooddash/types/src/user';

@Schema({ timestamps: true })
export class UserDocument extends Document {
  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: true, unique: true, index: true })
  email: string;

  @Prop({ type: String, required: true })
  passwordHash: string;

  @Prop({ type: String, required: true })
  phone: string;

  @Prop({
    required: true,
    type: String,
    enum: Object.values(Role),
    default: Role.CUSTOMER,
  })
  role: Role;

  @Prop({
    required: true,
    type: String,
    enum: Object.values(UserStatus),
    default: UserStatus.ACTIVE,
  })
  status: UserStatus;

  @Prop({ type: Boolean, default: false })
  isEmailVerified: boolean;

  @Prop({ type: String, required: false })
  refreshToken: string;

  @Prop({ type: String, required: false })
  avatarUrl: string;

  @Prop({ type: [String], default: [] })
  fcmTokens: string[];

  @Prop({ type: Object, default: { push: true, email: true, sms: false, orderUpdates: true, promotions: true } })
  notificationPreferences: {
    push: boolean;
    email: boolean;
    sms: boolean;
    orderUpdates: boolean;
    promotions: boolean;
  };

  @Prop({ type: Object, default: { language: 'en', theme: 'system' } })
  settings: {
    language: string;
    theme: string;
  };

  @Prop({ type: String, unique: true, sparse: true })
  referralCode?: string;

  @Prop({ type: Number, default: 0 })
  creditBalance: number;
}

export const UserSchema = SchemaFactory.createForClass(UserDocument);
export type UserDocumentType = UserDocument & Document;
