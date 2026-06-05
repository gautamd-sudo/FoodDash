import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { PromotionDocument, PromotionType } from './schemas/promotion.schema';
import { PromotionUsageDocument } from './schemas/promotion-usage.schema';
import { CreatePromotionDto, UpdatePromotionDto } from './dto/promotion.dto';

@Injectable()
export class PromotionsService {
  constructor(
    @InjectModel(PromotionDocument.name) private promotionModel: Model<PromotionDocument>,
    @InjectModel(PromotionUsageDocument.name) private usageModel: Model<PromotionUsageDocument>
  ) {}

  async create(dto: CreatePromotionDto): Promise<PromotionDocument> {
    const existing = await this.promotionModel.findOne({ code: dto.code.toUpperCase() });
    if (existing) throw new BadRequestException('Promotion code already exists');
    return this.promotionModel.create(dto);
  }

  async findAll(filters: any = {}): Promise<PromotionDocument[]> {
    return this.promotionModel.find(filters).exec();
  }

  async validatePromoCode(
    code: string,
    userId: string,
    restaurantId: string,
    subtotal: number,
    deliveryFee: number
  ): Promise<{ isValid: boolean; discountAmount: number; promotion?: PromotionDocument }> {
    const promotion = await this.promotionModel.findOne({ code: code.toUpperCase() });

    if (!promotion) {
      throw new NotFoundException('Invalid promo code');
    }

    if (!promotion.isActive) {
      throw new BadRequestException('Promo code is not active');
    }

    const now = new Date();
    if (promotion.startDate && now < new Date(promotion.startDate)) {
      throw new BadRequestException('Promo code is not active yet');
    }
    if (promotion.expiryDate && now > new Date(promotion.expiryDate)) {
      throw new BadRequestException('Promo code has expired');
    }

    if (promotion.minOrderAmount && subtotal < promotion.minOrderAmount) {
      throw new BadRequestException(`Minimum order amount of ${promotion.minOrderAmount} required`);
    }

    if (promotion.restaurantId && promotion.restaurantId.toString() !== restaurantId) {
      throw new BadRequestException('Promo code is not valid for this restaurant');
    }

    if (promotion.totalUsageLimit && promotion.currentUsageCount >= promotion.totalUsageLimit) {
      throw new BadRequestException('Promo code usage limit exceeded');
    }

    if (promotion.perUserLimit) {
      const userUsage = await this.usageModel.countDocuments({
        promotionId: promotion._id,
        userId: new Types.ObjectId(userId)
      });
      if (userUsage >= promotion.perUserLimit) {
        throw new BadRequestException('You have exceeded the usage limit for this promo code');
      }
    }

    let discountAmount = 0;

    switch (promotion.type) {
      case PromotionType.FIXED_AMOUNT:
        discountAmount = promotion.value;
        break;
      case PromotionType.PERCENTAGE:
        discountAmount = (subtotal * promotion.value) / 100;
        if (promotion.maxDiscount && discountAmount > promotion.maxDiscount) {
          discountAmount = promotion.maxDiscount;
        }
        break;
      case PromotionType.FREE_DELIVERY:
        discountAmount = deliveryFee;
        break;
    }

    // Discount cannot exceed subtotal (unless free delivery which covers delivery fee)
    if (promotion.type !== PromotionType.FREE_DELIVERY && discountAmount > subtotal) {
      discountAmount = subtotal;
    }

    return {
      isValid: true,
      discountAmount,
      promotion
    };
  }

  async recordUsage(
    promotionId: string,
    userId: string,
    orderId: string,
    discountApplied: number
  ): Promise<void> {
    await this.usageModel.create({
      promotionId: new Types.ObjectId(promotionId),
      userId: new Types.ObjectId(userId),
      orderId: new Types.ObjectId(orderId),
      discountApplied
    });

    await this.promotionModel.findByIdAndUpdate(promotionId, {
      $inc: { currentUsageCount: 1 }
    });
  }

  async disablePromotion(id: string): Promise<PromotionDocument> {
    return this.promotionModel.findByIdAndUpdate(id, { isActive: false }, { new: true }).exec() as any;
  }
}
