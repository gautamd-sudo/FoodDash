import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { DriverStatus } from '@fooddash/types';

@Schema()
export class PersonalDetails {
  @Prop({ type: String, required: true })
  fullName: string;

  @Prop({ type: String, required: true })
  dateOfBirth: string;

  @Prop({ type: String, required: true })
  phoneNumber: string;

  @Prop({ type: String, required: true })
  address: string;
}
const PersonalDetailsSchema = SchemaFactory.createForClass(PersonalDetails);

@Schema()
export class VehicleInfo {
  @Prop({ type: String, required: true })
  make: string;

  @Prop({ type: String, required: true })
  model: string;

  @Prop({ type: Number, required: true })
  year: number;

  @Prop({ type: String, required: true })
  color: string;

  @Prop({ type: String, required: true })
  licensePlate: string;

  @Prop({ type: String, required: true })
  registrationNumber: string;
}
const VehicleInfoSchema = SchemaFactory.createForClass(VehicleInfo);

@Schema()
export class DrivingLicense {
  @Prop({ type: String, required: true })
  number: string;

  @Prop({ type: String, required: true })
  expiryDate: string;

  @Prop({ type: String, required: true })
  frontImageUrl: string;

  @Prop({ type: String, required: true })
  backImageUrl: string;
}
const DrivingLicenseSchema = SchemaFactory.createForClass(DrivingLicense);

@Schema()
export class IdentityDocuments {
  @Prop({ type: String, required: true })
  type: string;

  @Prop({ type: String, required: true })
  number: string;

  @Prop({ type: String, required: true })
  frontImageUrl: string;

  @Prop({ type: String, required: true })
  backImageUrl: string;
}
const IdentityDocumentsSchema = SchemaFactory.createForClass(IdentityDocuments);

@Schema()
export class BankAccountDetails {
  @Prop({ type: String, required: true })
  accountName: string;

  @Prop({ type: String, required: true })
  accountNumber: string;

  @Prop({ type: String, required: true })
  routingNumber: string;

  @Prop({ type: String, required: true })
  bankName: string;
}
const BankAccountDetailsSchema = SchemaFactory.createForClass(BankAccountDetails);

@Schema()
export class Location {
  @Prop({ type: String, enum: ['Point'], default: 'Point' })
  type: string;

  @Prop({ type: [Number], required: true })
  coordinates: number[]; // [longitude, latitude]

  @Prop({ type: Number })
  bearing?: number;
}
const LocationSchema = SchemaFactory.createForClass(Location);
LocationSchema.index({ coordinates: '2dsphere' });

@Schema({ timestamps: true })
export class DriverDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'UserDocument', required: true, unique: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ type: String, enum: ['PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'SUSPENDED'], default: 'PENDING' })
  status: DriverStatus;

  @Prop({ type: PersonalDetailsSchema, required: true })
  personalDetails: PersonalDetails;

  @Prop({ type: VehicleInfoSchema, required: true })
  vehicleInfo: VehicleInfo;

  @Prop({ type: DrivingLicenseSchema, required: true })
  drivingLicense: DrivingLicense;

  @Prop({ type: IdentityDocumentsSchema, required: true })
  identityDocuments: IdentityDocuments;

  @Prop({ type: BankAccountDetailsSchema, required: true })
  bankAccountDetails: BankAccountDetails;

  @Prop({ type: String, enum: ['OFFLINE', 'ONLINE', 'BUSY', 'ON_DELIVERY'], default: 'OFFLINE' })
  availability: string;

  @Prop({ type: LocationSchema })
  currentLocation?: Location;

  @Prop({ type: Number, default: 5.0 })
  rating: number;

  @Prop({ type: Number, default: 100 })
  acceptanceRate: number;

  @Prop({ type: Number, default: 0 })
  weeklyEarnings: number;

  @Prop({ type: String })
  rejectionReason?: string;
}

export const DriverSchema = SchemaFactory.createForClass(DriverDocument);
export type DriverDocumentType = DriverDocument & Document;
