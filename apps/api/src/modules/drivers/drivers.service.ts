import { Injectable, NotFoundException, BadRequestException, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DriverDocument, DriverDocumentType } from './schemas/driver.schema';
import { CreateDriverDto } from './dto/create-driver.dto';
import { UpdateDriverStatusDto } from './dto/update-driver-status.dto';
import { DriverStatus, DriverAvailabilityStatus } from '@fooddash/types';
import { RedisService } from '../../shared/redis/redis.service';
import { DriversGateway } from './drivers.gateway';

@Injectable()
export class DriversService {
  constructor(
    @InjectModel(DriverDocument.name) private driverModel: Model<DriverDocumentType>,
    @Inject(RedisService) private redisService: RedisService,
    @Inject(DriversGateway) private driversGateway: DriversGateway,
  ) {}

  async findByUserId(userId: string): Promise<DriverDocumentType | null> {
    return this.driverModel.findOne({ userId }).exec();
  }

  async findById(id: string): Promise<DriverDocumentType | null> {
    return this.driverModel.findById(id).exec();
  }

  async findAll(status?: DriverStatus): Promise<DriverDocumentType[]> {
    const query = status ? { status } : {};
    return this.driverModel.find(query).exec();
  }

  async getDriverAvailability(driverId: string): Promise<DriverAvailabilityStatus> {
    const cachedStatus = await this.redisService.get(`driver:${driverId}:availability`);
    if (cachedStatus) {
      return cachedStatus as DriverAvailabilityStatus;
    }
    const driver = await this.findById(driverId);
    return driver?.availability as DriverAvailabilityStatus || 'OFFLINE';
  }

  async findOnlineDrivers(): Promise<DriverDocumentType[]> {
    // In a real production system, you'd scan Redis or use Redis geo queries
    return this.driverModel.find({ availability: 'ONLINE', status: 'APPROVED' }).exec();
  }

  async create(userId: string, createDto: CreateDriverDto): Promise<DriverDocumentType> {
    const existingDriver = await this.findByUserId(userId);
    if (existingDriver) {
      throw new BadRequestException('Driver profile already exists for this user');
    }

    const newDriver = new this.driverModel({
      ...createDto,
      userId,
      status: 'PENDING',
      availability: 'OFFLINE',
    });
    return newDriver.save();
  }

  async updateStatus(id: string, updateDto: UpdateDriverStatusDto): Promise<DriverDocumentType> {
    const driver = await this.driverModel.findById(id);
    if (!driver) {
      throw new NotFoundException('Driver not found');
    }

    driver.status = updateDto.status;
    if (updateDto.rejectionReason) {
      driver.rejectionReason = updateDto.rejectionReason;
    } else if (updateDto.status === 'APPROVED' || updateDto.status === 'PENDING') {
      driver.rejectionReason = undefined;
    }

    // Only approved drivers can be online
    if (driver.status !== 'APPROVED') {
      driver.availability = 'OFFLINE';
      await this.redisService.set(`driver:${id}:availability`, 'OFFLINE');
      this.driversGateway.notifyAvailabilityUpdate(id, 'OFFLINE', driver.currentLocation);
    }

    return driver.save();
  }

  async updateAvailability(userId: string, availability: DriverAvailabilityStatus): Promise<DriverDocumentType | null> {
    const driver = await this.findByUserId(userId);
    if (!driver) {
      throw new NotFoundException('Driver not found');
    }

    if (availability !== 'OFFLINE' && driver.status !== 'APPROVED') {
      throw new BadRequestException('Only approved drivers can go online');
    }

    driver.availability = availability;
    await driver.save();

    // Cache in Redis
    await this.redisService.set(`driver:${driver.id}:availability`, availability);
    
    // Broadcast via socket
    this.driversGateway.notifyAvailabilityUpdate(driver.id, availability, driver.currentLocation);

    return driver;
  }

  async updateLocation(
    userId: string,
    location: { lat: number; lng: number; bearing?: number },
  ): Promise<DriverDocumentType | null> {
    const driver = await this.findByUserId(userId);
    if (!driver) {
      throw new NotFoundException('Driver not found');
    }
    driver.currentLocation = {
      type: 'Point',
      coordinates: [location.lng, location.lat],
      bearing: location.bearing
    } as any;
    await driver.save();

    // Cache location in redis (for fast retrieval)
    await this.redisService.set(`driver:${driver.id}:location`, JSON.stringify(location));

    // Broadcast location
    this.driversGateway.notifyLocationUpdate(driver.id, location);

    return driver;
  }
}
