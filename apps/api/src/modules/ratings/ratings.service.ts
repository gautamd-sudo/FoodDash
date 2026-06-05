import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types as MongooseTypes } from 'mongoose';
import { RatingDocument } from './schemas/rating.schema';

@Injectable()
export class RatingsService {
  constructor(@InjectModel(RatingDocument.name) private ratingModel: Model<RatingDocument>) {}

  async create(customerId: string, createDto: any): Promise<RatingDocument> {
    const newRating = new this.ratingModel({
      ...createDto,
      customerId: new MongooseTypes.ObjectId(customerId),
    });
    return newRating.save();
  }

  async findByTarget(targetId: string): Promise<RatingDocument[]> {
    return this.ratingModel.find({ 
        targetId: new MongooseTypes.ObjectId(targetId),
        status: { $ne: 'HIDDEN' }
      })
      .populate('customerId', 'name avatarUrl')
      .sort({ createdAt: -1 })
      .exec();
  }

  async getStats(targetId: string) {
    const objectId = new MongooseTypes.ObjectId(targetId);
    
    const stats = await this.ratingModel.aggregate([
      { $match: { targetId: objectId, status: { $ne: 'HIDDEN' } } },
      {
        $group: {
          _id: null,
          averageScore: { $avg: '$score' },
          totalReviews: { $sum: 1 },
          1: { $sum: { $cond: [{ $eq: ['$score', 1] }, 1, 0] } },
          2: { $sum: { $cond: [{ $eq: ['$score', 2] }, 1, 0] } },
          3: { $sum: { $cond: [{ $eq: ['$score', 3] }, 1, 0] } },
          4: { $sum: { $cond: [{ $eq: ['$score', 4] }, 1, 0] } },
          5: { $sum: { $cond: [{ $eq: ['$score', 5] }, 1, 0] } },
        }
      }
    ]);

    if (!stats || stats.length === 0) {
      return { averageScore: 0, totalReviews: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } };
    }

    const s = stats[0];
    return {
      averageScore: Number(s.averageScore.toFixed(1)),
      totalReviews: s.totalReviews,
      distribution: {
        1: s['1'],
        2: s['2'],
        3: s['3'],
        4: s['4'],
        5: s['5']
      }
    };
  }

  async flagRating(ratingId: string, reason: string): Promise<RatingDocument | null> {
    return this.ratingModel.findByIdAndUpdate(
      ratingId,
      { status: 'FLAGGED', flagReason: reason },
      { new: true }
    );
  }

  async moderateRating(ratingId: string, status: 'PUBLISHED' | 'FLAGGED' | 'HIDDEN', notes: string): Promise<RatingDocument | null> {
    return this.ratingModel.findByIdAndUpdate(
      ratingId,
      { status, moderatorNotes: notes },
      { new: true }
    );
  }

  async getFlaggedRatings(): Promise<RatingDocument[]> {
    return this.ratingModel.find({ status: 'FLAGGED' })
      .populate('customerId', 'name avatarUrl')
      .sort({ createdAt: -1 })
      .exec();
  }
}
