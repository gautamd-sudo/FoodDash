import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AnalyticsService } from './analytics.service';
import { AnalyticsController } from './analytics.controller';
import { OrdersModule } from '../orders/orders.module';
import { OrderDocument, OrderSchema } from '../orders/schemas/order.schema';
import { AnalyticsEventDocument, AnalyticsEventSchema } from './schemas/analytics-event.schema';

@Module({
  imports: [
    OrdersModule,
    MongooseModule.forFeature([
      { name: OrderDocument.name, schema: OrderSchema },
      { name: AnalyticsEventDocument.name, schema: AnalyticsEventSchema }
    ]),
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
  exports: [AnalyticsService],
})
export class AnalyticsModule {}
