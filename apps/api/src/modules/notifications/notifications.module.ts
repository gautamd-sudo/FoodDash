import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NotificationsService } from './notifications.service';
import { NotificationsController } from './notifications.controller';
import { NotificationDocument, NotificationSchema } from './schemas/notification.schema';
import { BullModule } from '@nestjs/bullmq';
import { NotificationsListener } from './notifications.listener';
import { NotificationsProcessor } from './notifications.processor';
import { UsersModule } from '../users/users.module';
import { EmailModule } from '../email/email.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: NotificationDocument.name, schema: NotificationSchema }]),
    BullModule.registerQueue({ name: 'notifications' }),
    UsersModule,
    EmailModule,
  ],
  controllers: [NotificationsController],
  providers: [NotificationsService, NotificationsListener, NotificationsProcessor],
  exports: [NotificationsService],
})
export class NotificationsModule {}
