import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SearchController } from './search.controller';
import { SearchService } from './search.service';
import { RestaurantDocument, RestaurantSchema } from '../restaurants/schemas/restaurant.schema';
import { MenuItemDocument, MenuItemSchema } from '../menus/schemas/menu.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: RestaurantDocument.name, schema: RestaurantSchema },
      { name: MenuItemDocument.name, schema: MenuItemSchema }
    ])
  ],
  controllers: [SearchController],
  providers: [SearchService],
  exports: [SearchService]
})
export class SearchModule {}
