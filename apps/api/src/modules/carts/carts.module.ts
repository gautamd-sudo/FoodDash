import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CartsController } from './carts.controller';
import { CartsService } from './carts.service';
import { CartDocument, CartSchema } from './schemas/cart.schema';
import { MenuItemDocument, MenuItemSchema } from '../menus/schemas/menu.schema';
import { RestaurantDocument, RestaurantSchema } from '../restaurants/schemas/restaurant.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CartDocument.name, schema: CartSchema },
      { name: MenuItemDocument.name, schema: MenuItemSchema },
      { name: RestaurantDocument.name, schema: RestaurantSchema },
    ]),
  ],
  controllers: [CartsController],
  providers: [CartsService],
  exports: [CartsService],
})
export class CartsModule {}
