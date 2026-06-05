import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { DispatchService } from './dispatch.service';
import { DispatchProcessor } from './dispatch.processor';
import { DispatchController } from './dispatch.controller';
import { OrdersModule } from '../orders/orders.module';
import { DriversModule } from '../drivers/drivers.module';
import { RestaurantsModule } from '../restaurants/restaurants.module';
import { RedisModule } from '../../shared/redis/redis.module';

import { ConfigModule } from '@nestjs/config';
import { DispatchScoringService } from './dispatch-scoring.service';

@Module({
  imports: [
    ConfigModule,
    BullModule.registerQueue({
      name: 'dispatch',
    }),
    OrdersModule,
    DriversModule,
    RestaurantsModule,
    RedisModule,
  ],
  controllers: [DispatchController],
  providers: [DispatchService, DispatchProcessor, DispatchScoringService],
  exports: [DispatchService, DispatchScoringService],
})
export class DispatchModule {}
