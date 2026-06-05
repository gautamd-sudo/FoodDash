import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { NotificationDocument } from './schemas/notification.schema';
import { SocketGateway } from '../../shared/socket/socket.gateway';

import { UsersService } from '../users/users.service';
import { EmailService } from '../email/email.service';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(@InjectModel(NotificationDocument.name) private notificationModel: Model<NotificationDocument>,
    private readonly socketGateway: SocketGateway,
    private readonly usersService: UsersService,
    private readonly emailService: EmailService,
  ) {}

  async createNotification(createDto: any): Promise<NotificationDocument> {
    const newNotification = new this.notificationModel(createDto);
    return newNotification.save();
  }

  async findByUser(userId: string, page: number = 1, limit: number = 20) {
    const query = { userId: new Types.ObjectId(userId) };
    const total = await this.notificationModel.countDocuments(query);
    const unreadCount = await this.notificationModel.countDocuments({ ...query, isRead: false });
    const items = await this.notificationModel.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    return { items, total, unreadCount, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async markAsRead(id: string): Promise<NotificationDocument | null> {
    return this.notificationModel.findByIdAndUpdate(id, { isRead: true }, { new: true }).exec();
  }

  async markAllAsRead(userId: string): Promise<{ modifiedCount: number }> {
    const result = await this.notificationModel.updateMany(
      { userId: new Types.ObjectId(userId), isRead: false },
      { isRead: true }
    ).exec();
    return { modifiedCount: result.modifiedCount };
  }

  async sendInApp(userId: string, title: string, message: string): Promise<NotificationDocument> {
    const notification = await this.createNotification({
      userId: new Types.ObjectId(userId),
      title,
      message,
      type: 'IN_APP',
    });

    // Emit real-time WebSocket event
    this.socketGateway.sendToRoom(`user_${userId}`, 'newNotification', notification);
    return notification;
  }

  async sendPush(userId: string, title: string, message: string, payload?: any): Promise<void> {
    const user = await this.usersService.findById(userId);
    if (!user) {
      this.logger.warn(`Cannot send push to unknown user ${userId}`);
      return;
    }

    // Check preferences (defaults to true if not set)
    const wantsPush = user.notificationPreferences?.push !== false;
    const isPromo = payload?.type === 'PROMOTION';
    const wantsPromo = user.notificationPreferences?.promotions !== false;
    const wantsOrderUpdates = user.notificationPreferences?.orderUpdates !== false;

    if (!wantsPush) {
      this.logger.log(`User ${userId} has push notifications disabled. Skipping.`);
      return;
    }
    if (isPromo && !wantsPromo) {
      this.logger.log(`User ${userId} has promotional notifications disabled. Skipping.`);
      return;
    }
    if (!isPromo && !wantsOrderUpdates) {
      this.logger.log(`User ${userId} has order update notifications disabled. Skipping.`);
      return;
    }

    const tokens = user.fcmTokens || [];
    if (tokens.length === 0) {
      this.logger.log(`User ${userId} has no FCM tokens registered.`);
      return;
    }

    // Mock FCM Integration
    this.logger.log(`[FCM PUSH] Sending to ${tokens.length} devices for User ${userId}`);
    this.logger.log(`[FCM PUSH] Title: ${title} | Message: ${message}`);
    // Here we would typically call: await firebaseAdmin.messaging().sendMulticast({ tokens, notification: { title, body: message } })
  }

  async sendEmail(userId: string, title: string, message: string, email: string, templateContext?: any): Promise<void> {
    const user = await this.usersService.findById(userId);
    if (!user || user.notificationPreferences?.email === false) {
      this.logger.log(`User ${userId} has email notifications disabled. Skipping email.`);
      return;
    }
    
    // Instead of raw html template, dispatch to proper EmailService methods based on title or a dedicated event
    // For general notification fallback:
    this.logger.log(`Dispatching generic notification email to ${email}`);
    // But ideally we'd trigger EmailService directly from the listener.
  }
}
