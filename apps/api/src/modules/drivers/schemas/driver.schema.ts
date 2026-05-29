import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema()
export class VehicleInfo {
  @Prop({ required: true })
  make: string;

  @Prop({ required: true })
  model: string;

  @Prop({ required: true })
  year: number;

  @Prop({ required: true })
  licensePlate: string;
}

const VehicleInfoSchema = SchemaFactory.createForClass(VehicleInfo);

@Schema()
export class Location {
  @Prop({ required: true })
  lat: number;

  @Prop({ required: true })
  lng: number;

  @Prop()
  bearing?: number;
}

const LocationSchema = SchemaFactory.createForClass(Location);

@Schema({ timestamps: true })
export class DriverDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true, unique: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ type: VehicleInfoSchema, required: true })
  vehicleInfo: VehicleInfo;

  @Prop({ default: false })
  isOnline: boolean;

  @Prop({ type: LocationSchema })
  currentLocation?: Location;

  @Prop({ default: 5.0 })
  rating: number;

  @Prop({ default: 100 })
  acceptanceRate: number;

  @Prop({ default: 0 })
  weeklyEarnings: number;
}

export const DriverSchema = SchemaFactory.createForClass(DriverDocument);
export type DriverDocumentType = DriverDocument & Document;
