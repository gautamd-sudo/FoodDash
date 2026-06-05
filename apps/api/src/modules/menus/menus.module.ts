import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MenusService } from './menus.service';
import { MenusController } from './menus.controller';
import { MenuItemDocument, MenuItemSchema } from './schemas/menu.schema';
import { MenuCategoryDocument, MenuCategorySchema } from './schemas/menu-category.schema';

@Module({
  imports: [MongooseModule.forFeature([
    { name: MenuItemDocument.name, schema: MenuItemSchema },
    { name: MenuCategoryDocument.name, schema: MenuCategorySchema }
  ])],
  controllers: [MenusController],
  providers: [MenusService],
  exports: [MenusService],
})
export class MenusModule {}
