import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MenusService } from './menus.service';
import { MenusController } from './menus.controller';
import { MenuItemDocument, MenuItemSchema } from './schemas/menu.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: MenuItemDocument.name, schema: MenuItemSchema }])],
  controllers: [MenusController],
  providers: [MenusService],
  exports: [MenusService],
})
export class MenusModule {}
