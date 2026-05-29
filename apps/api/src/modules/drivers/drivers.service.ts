import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DriverDocument } from './schemas/driver.schema';

@Injectable()
export class DriversService {
  constructor(@InjectModel(DriverDocument.name) private driverModel: Model<DriverDocument>) {}

  async findByUserId(userId: string): Promise<DriverDocument | null> {
    return this.driverModel.findOne({ userId }).exec();
  }

  async findOnlineDrivers(): Promise<DriverDocument[]> {
    return this.driverModel.find({ isOnline: true }).exec();
  }

  async create(userId: string, createDto: any): Promise<DriverDocument> {
    const newDriver = new this.driverModel({
      ...createDto,
      userId,
      isOnline: false,
    });
    return newDriver.save();
  }

  async updateOnlineStatus(userId: string, isOnline: boolean): Promise<DriverDocument | null> {
    return this.driverModel.findOneAndUpdate({ userId }, { isOnline }, { new: true }).exec();
  }

  async updateLocation(
    userId: string,
    location: { lat: number; lng: number; bearing?: number },
  ): Promise<DriverDocument | null> {
    return this.driverModel
      .findOneAndUpdate({ userId }, { currentLocation: location }, { new: true })
      .exec();
  }
}
