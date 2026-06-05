import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ReferralsService } from './referrals.service';
import { ReferralsController } from './referrals.controller';
import { BullModule } from '@nestjs/bullmq';
import { ReferralEventDocument, ReferralEventSchema } from './schemas/referral-event.schema';
import { UsersModule } from '../users/users.module';
import { PromotionsModule } from '../promotions/promotions.module';
import { WalletModule } from '../wallet/wallet.module';
import { FraudModule } from '../fraud/fraud.module';

import { ReferralsListener } from './referrals.listener';
import { ReferralsProcessor } from './referrals.processor';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ReferralEventDocument.name, schema: ReferralEventSchema }]),
    BullModule.registerQueue({ name: 'referrals' }),
    forwardRef(() => UsersModule),
    forwardRef(() => PromotionsModule),
    forwardRef(() => WalletModule),
    forwardRef(() => FraudModule),
  ],
  controllers: [ReferralsController],
  providers: [ReferralsService, ReferralsListener, ReferralsProcessor],
  exports: [ReferralsService],
})
export class ReferralsModule {}
