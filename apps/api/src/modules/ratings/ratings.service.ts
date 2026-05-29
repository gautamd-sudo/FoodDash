import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RatingDocument } from './schemas/rating.schema';

@Injectable()
export class RatingsService {
  constructor(@InjectModel(RatingDocument.name) private ratingModel: Model<RatingDocument>) {}

  async create(customerId: string, createDto: any): Promise<RatingDocument> {
    const newRating = new this.ratingModel({
      ...createDto,
      customerId,
    });
    return newRating.save();
  }

  async findByTarget(targetId: string): Promise<RatingDocument[]> {
    return this.ratingModel.find({ targetId }).exec();
  }
}
