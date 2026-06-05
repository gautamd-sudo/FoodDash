import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum AddressType {
  HOME = 'Home',
  WORK = 'Work',
  OTHER = 'Other',
}

@Schema({ _id: false })
export class Location {
  @Prop({ type: Number, required: true })
  lat: number;

  @Prop({ type: Number, required: true })
  lng: number;
}
export const LocationSchema = SchemaFactory.createForClass(Location);

@Schema({ timestamps: true })
export class AddressDocument extends Document {
  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  userId: Types.ObjectId;

  @Prop({ type: String, required: true, enum: Object.values(AddressType), default: AddressType.OTHER })
  title: AddressType;

  @Prop({ type: String, required: true })
  addressLine1: string;

  @Prop({ type: String, required: false })
  addressLine2?: string;

  @Prop({ type: String, required: true })
  city: string;

  @Prop({ type: String, required: true })
  state: string;

  @Prop({ type: String, required: true })
  zipCode: string;

  @Prop({ type: String, required: true })
  country: string;

  @Prop({ type: LocationSchema, required: false })
  location?: Location;

  @Prop({ type: Boolean, default: false })
  isDefault: boolean;
}

export const AddressSchema = SchemaFactory.createForClass(AddressDocument);
export type AddressDocumentType = AddressDocument & Document;
