import { Controller, Get, Post, Body, Param, UseGuards, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AnalyticsService } from './analytics.service';

@ApiTags('Analytics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(@Inject(AnalyticsService) private readonly analyticsService: AnalyticsService) {}

  @Get('platform')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get global platform analytics overview' })
  async getPlatformOverview() {
    return this.analyticsService.getPlatformOverview();
  }

  @Get('restaurant')
  @Roles('RESTAURANT_OWNER', 'RESTAURANT_MANAGER')
  @ApiOperation({ summary: "Get analytics for the logged-in user's restaurant" })
  async getRestaurantAnalytics(@CurrentUser() user: any) {
    const restaurantId = user.restaurantId;
    return this.analyticsService.getRestaurantAnalytics(restaurantId);
  }

  @Get('restaurant/:restaurantId')
  @Roles('ADMIN', 'RESTAURANT_OWNER')
  @ApiOperation({ summary: 'Get sales analytics for a restaurant' })
  async getRestaurantSales(@Param('restaurantId') restaurantId: string) {
    return this.analyticsService.getRestaurantSales(restaurantId);
  }

  @Get('delivery')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get global delivery analytics' })
  async getDeliveryAnalytics() {
    return this.analyticsService.getDeliveryAnalytics();
  }
  @Get('operations')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get live operations overview' })
  async getOperationsOverview() {
    return this.analyticsService.getOperationsOverview();
  }

  // --- PRODUCT ANALYTICS --- //

  @Post('events')
  @ApiOperation({ summary: 'Track a product analytics event' })
  async trackEvent(@Body('eventName') eventName: string, @Body() payload: any) {
    // Note: In production, payload should be validated with a DTO
    return this.analyticsService.trackEvent(eventName, payload);
  }

  @Get('funnel')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get the product conversion funnel' })
  async getConversionFunnel() {
    return this.analyticsService.getConversionFunnel();
  }

  @Get('retention')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get user retention metrics' })
  async getRetentionMetrics() {
    return this.analyticsService.getRetentionMetrics();
  }
}
