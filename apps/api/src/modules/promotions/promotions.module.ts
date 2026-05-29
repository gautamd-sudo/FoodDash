import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PromotionsService } from './promotions.service';
import { PromotionsController } from './promotions.controller';
import { PromotionDocument, PromotionSchema } from './schemas/promotion.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: PromotionDocument.name, schema: PromotionSchema }])],
  controllers: [PromotionsController],
  providers: [PromotionsService],
  exports: [PromotionsService],
})
export class PromotionsModule {}
