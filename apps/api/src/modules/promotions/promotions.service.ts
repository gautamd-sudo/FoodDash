import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PromotionDocument } from './schemas/promotion.schema';

@Injectable()
export class PromotionsService {
  constructor(
    @InjectModel(PromotionDocument.name) private promotionModel: Model<PromotionDocument>,
  ) {}

  async create(createDto: any): Promise<PromotionDocument> {
    const newPromo = new this.promotionModel(createDto);
    return newPromo.save();
  }

  async validatePromoCode(code: string): Promise<PromotionDocument> {
    const promo = await this.promotionModel.findOne({ code, isActive: true }).exec();
    if (!promo) {
      throw new BadRequestException('Invalid or inactive promo code');
    }
    if (promo.expiresAt < new Date()) {
      throw new BadRequestException('Promo code has expired');
    }
    if (promo.maxUses > 0 && promo.currentUses >= promo.maxUses) {
      throw new BadRequestException('Promo code has reached max usage limit');
    }
    return promo;
  }

  async deactivate(id: string): Promise<PromotionDocument | null> {
    return this.promotionModel.findByIdAndUpdate(id, { isActive: false }, { new: true }).exec();
  }
}
