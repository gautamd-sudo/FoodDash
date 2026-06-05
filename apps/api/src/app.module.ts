import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-store';
import { ConfigModule as AppConfigModule } from './config/config.module';
import { RedisModule } from './shared/redis/redis.module';
import { SocketModule } from './shared/socket/socket.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { RestaurantsModule } from './modules/restaurants/restaurants.module';
import { MenusModule } from './modules/menus/menus.module';
import { OrdersModule } from './modules/orders/orders.module';
import { DriversModule } from './modules/drivers/drivers.module';
import { DispatchModule } from './modules/dispatch/dispatch.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { PromotionsModule } from './modules/promotions/promotions.module';
import { ReferralsModule } from './modules/referrals/referrals.module';
import { RatingsModule } from './modules/ratings/ratings.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { AdminModule } from './modules/admin/admin.module';
import { MediaModule } from './modules/media/media.module';
import { CartsModule } from './modules/carts/carts.module';
import { AddressesModule } from './modules/addresses/addresses.module';
import { CheckoutModule } from './modules/checkout/checkout.module';
import { TimelineModule } from './modules/timeline/timeline.module';
import { EmailModule } from './modules/email/email.module';
import { WalletModule } from './modules/wallet/wallet.module';
import { SupportModule } from './modules/support/support.module';
import { AuditModule } from './modules/audit/audit.module';
import { AuditMiddleware } from './common/middleware/audit.middleware';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { FraudModule } from './modules/fraud/fraud.module';
import { SearchModule } from './modules/search/search.module';
import { RecommendationsModule } from './modules/recommendations/recommendations.module';
import { ObservabilityModule } from './modules/observability/observability.module';
import { HealthModule } from './modules/health/health.module';
import { LoggerMiddleware } from './modules/observability/logger.middleware';
import { CustomMetricsService } from './modules/observability/custom-metrics.service';
import { mongooseMetricsPlugin } from './modules/observability/mongoose-metrics.plugin';


@Module({
  imports: [
    AppConfigModule,
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        store: await redisStore({
          socket: {
            host: configService.get<string>('redis.host', 'localhost'),
            port: configService.get<number>('redis.port', 6379),
          },
          password: configService.get<string>('redis.password'),
        }),
        ttl: 60 * 5, // 5 minutes default
      }),
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule, ObservabilityModule],
      useFactory: async (configService: ConfigService, metricsService: CustomMetricsService) => {
        const uri = configService.get<string>('MONGODB_URI');
        return {
          uri,
          connectionFactory: (connection) => {
            connection.plugin(mongooseMetricsPlugin, { metricsService });
            return connection;
          }
        };
      },
      inject: [ConfigService, CustomMetricsService],
    }),
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        connection: {
          host: configService.get<string>('redis.host'),
          port: configService.get<number>('redis.port'),
          password: configService.get<string>('redis.password'),
        },
      }),
    }),
    RedisModule,
    SocketModule,
    AuthModule,
    UsersModule,
    RestaurantsModule,
    MenusModule,
    OrdersModule,
    DriversModule,
    DispatchModule,
    PaymentsModule,
    PromotionsModule,
    ReferralsModule,
    RatingsModule,
    NotificationsModule,
    AnalyticsModule,
    AdminModule,
    MediaModule,
    CartsModule,
    AddressesModule,
    CheckoutModule,
    EventEmitterModule.forRoot(),
    TimelineModule,
    EmailModule,
    WalletModule,
    SupportModule,
    FraudModule,
    AuditModule,
    SearchModule,
    RecommendationsModule,
    ObservabilityModule,
    HealthModule,
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 100,
    }]),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware, AuditMiddleware)
      .forRoutes('*');
  }
}
