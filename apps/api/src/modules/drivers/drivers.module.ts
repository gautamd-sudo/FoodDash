import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DriversService } from './drivers.service';
import { DriversController } from './drivers.controller';
import { DriverDocument, DriverSchema } from './schemas/driver.schema';

import { DriversGateway } from './drivers.gateway';

@Module({
  imports: [MongooseModule.forFeature([{ name: DriverDocument.name, schema: DriverSchema }])],
  controllers: [DriversController],
  providers: [DriversService, DriversGateway],
  exports: [DriversService],
})
export class DriversModule {}
