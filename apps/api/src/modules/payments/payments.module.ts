import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { PaymentIntentDocument, PaymentIntentSchema } from './schemas/payment-intent.schema';
import { PaymentTransactionDocument, PaymentTransactionSchema } from './schemas/payment-transaction.schema';
import { PaymentAuditDocument, PaymentAuditSchema } from './schemas/payment-audit.schema';
import { OrdersModule } from '../orders/orders.module';
import { FraudModule } from '../fraud/fraud.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PaymentIntentDocument.name, schema: PaymentIntentSchema },
      { name: PaymentTransactionDocument.name, schema: PaymentTransactionSchema },
      { name: PaymentAuditDocument.name, schema: PaymentAuditSchema },
    ]),
    forwardRef(() => OrdersModule),
    FraudModule,
  ],
  controllers: [PaymentsController],
  providers: [PaymentsService],
  exports: [PaymentsService],
})
export class PaymentsModule {}
