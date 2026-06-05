import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PromotionsService } from './promotions.service';
import { PromotionsController } from './promotions.controller';
import { PromotionDocument, PromotionSchema } from './schemas/promotion.schema';
import { PromotionUsageDocument, PromotionUsageSchema } from './schemas/promotion-usage.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PromotionDocument.name, schema: PromotionSchema },
      { name: PromotionUsageDocument.name, schema: PromotionUsageSchema },
    ]),
  ],
  controllers: [PromotionsController],
  providers: [PromotionsService],
  exports: [PromotionsService],
})
export class PromotionsModule {}
