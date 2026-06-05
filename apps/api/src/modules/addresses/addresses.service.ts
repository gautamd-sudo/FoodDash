import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { AddressDocument, AddressDocumentType } from './schemas/address.schema';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressesService {
  constructor(@InjectModel(AddressDocument.name)
    private readonly addressModel: Model<AddressDocumentType>,
  ) {}

  // Mock Geocoding
  private async geocodeAddress(_addressStr: string): Promise<{ lat: number; lng: number }> {
    // Simple mock logic
    return {
      lat: Math.random() * 180 - 90,
      lng: Math.random() * 360 - 180,
    };
  }

  async create(userId: string, createAddressDto: CreateAddressDto) {
    const addressData: any = { ...createAddressDto, userId: new Types.ObjectId(userId) };

    if (!addressData.location) {
      const addressStr = `${addressData.addressLine1}, ${addressData.city}, ${addressData.state} ${addressData.zipCode}, ${addressData.country}`;
      addressData.location = await this.geocodeAddress(addressStr);
    }

    if (addressData.isDefault) {
      await this.addressModel.updateMany({ userId: new Types.ObjectId(userId) }, { isDefault: false });
    } else {
      const count = await this.addressModel.countDocuments({ userId: new Types.ObjectId(userId) });
      if (count === 0) {
        addressData.isDefault = true;
      }
    }

    const createdAddress = new this.addressModel(addressData);
    return createdAddress.save();
  }

  async findAll(userId: string) {
    return this.addressModel.find({ userId: new Types.ObjectId(userId) }).exec();
  }

  async findOne(userId: string, id: string) {
    const address = await this.addressModel.findOne({
      _id: new Types.ObjectId(id),
      userId: new Types.ObjectId(userId),
    }).exec();

    if (!address) {
      throw new NotFoundException(`Address #${id} not found`);
    }

    return address;
  }

  async update(userId: string, id: string, updateAddressDto: UpdateAddressDto) {
    const addressData: any = { ...updateAddressDto };

    if (addressData.isDefault) {
      await this.addressModel.updateMany({ userId: new Types.ObjectId(userId) }, { isDefault: false });
    }

    if (
      (!addressData.location) &&
      (addressData.addressLine1 || addressData.city || addressData.state || addressData.zipCode || addressData.country)
    ) {
        const existing = await this.findOne(userId, id);
        const fullAddress = {
          addressLine1: addressData.addressLine1 || existing.addressLine1,
          city: addressData.city || existing.city,
          state: addressData.state || existing.state,
          zipCode: addressData.zipCode || existing.zipCode,
          country: addressData.country || existing.country,
        };
        const addressStr = `${fullAddress.addressLine1}, ${fullAddress.city}, ${fullAddress.state} ${fullAddress.zipCode}, ${fullAddress.country}`;
        addressData.location = await this.geocodeAddress(addressStr);
    }

    const updatedAddress = await this.addressModel
      .findOneAndUpdate(
        { _id: new Types.ObjectId(id), userId: new Types.ObjectId(userId) },
        { $set: addressData },
        { new: true },
      )
      .exec();

    if (!updatedAddress) {
      throw new NotFoundException(`Address #${id} not found`);
    }

    return updatedAddress;
  }

  async remove(userId: string, id: string) {
    const deletedAddress = await this.addressModel
      .findOneAndDelete({ _id: new Types.ObjectId(id), userId: new Types.ObjectId(userId) })
      .exec();

    if (!deletedAddress) {
      throw new NotFoundException(`Address #${id} not found`);
    }

    if (deletedAddress.isDefault) {
      const remainingAddress = await this.addressModel.findOne({ userId: new Types.ObjectId(userId) }).exec();
      if (remainingAddress) {
        remainingAddress.isDefault = true;
        await remainingAddress.save();
      }
    }

    return deletedAddress;
  }
}
