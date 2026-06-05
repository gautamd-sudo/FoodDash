import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FraudLog, FraudLogSchema } from './schemas/fraud-log.schema';
import { FraudService } from './fraud.service';
import { FraudController } from './fraud.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: FraudLog.name, schema: FraudLogSchema }]),
  ],
  controllers: [FraudController],
  providers: [FraudService],
  exports: [FraudService],
})
export class FraudModule {}
