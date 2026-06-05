import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RecommendationsController } from './recommendations.controller';
import { RecommendationsService } from './recommendations.service';
import { OrderDocument, OrderSchema } from '../orders/schemas/order.schema';
import { RestaurantDocument, RestaurantSchema } from '../restaurants/schemas/restaurant.schema';
import { MenuItemDocument, MenuItemSchema } from '../menus/schemas/menu.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: OrderDocument.name, schema: OrderSchema },
      { name: RestaurantDocument.name, schema: RestaurantSchema },
      { name: MenuItemDocument.name, schema: MenuItemSchema },
    ])
  ],
  controllers: [RecommendationsController],
  providers: [RecommendationsService],
  exports: [RecommendationsService]
})
export class RecommendationsModule {}
