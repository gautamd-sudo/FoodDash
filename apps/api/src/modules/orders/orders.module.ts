import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { OrdersGateway } from './orders.gateway';
import { OrderDocument, OrderSchema } from './schemas/order.schema';
import { CartsModule } from '../carts/carts.module';
import { CheckoutModule } from '../checkout/checkout.module';
import { AddressesModule } from '../addresses/addresses.module';
import { PromotionsModule } from '../promotions/promotions.module';
import { WalletModule } from '../wallet/wallet.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: OrderDocument.name, schema: OrderSchema }]),
    forwardRef(() => CartsModule),
    forwardRef(() => CheckoutModule),
    forwardRef(() => AddressesModule),
    forwardRef(() => PromotionsModule),
    forwardRef(() => WalletModule),
  ],
  controllers: [OrdersController],
  providers: [OrdersService, OrdersGateway],
  exports: [OrdersService],
})
export class OrdersModule {}
