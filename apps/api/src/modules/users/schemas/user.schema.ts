import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { UserRole } from '@fooddash/types';

@Schema({ timestamps: true })
export class UserDocument extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true, index: true })
  email: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({ required: true })
  phone: string;

  @Prop({
    required: true,
    type: String,
    enum: [
      'CUSTOMER',
      'DRIVER',
      'RESTAURANT_OWNER',
      'RESTAURANT_MANAGER',
      'RESTAURANT_KITCHEN',
      'ADMIN',
    ],
  })
  role: UserRole;
}

export const UserSchema = SchemaFactory.createForClass(UserDocument);
export type UserDocumentType = UserDocument & Document;
