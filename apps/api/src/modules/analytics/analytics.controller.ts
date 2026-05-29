import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { AnalyticsService } from './analytics.service';

@ApiTags('Analytics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('platform')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get global platform analytics overview' })
  async getPlatformOverview() {
    return this.analyticsService.getPlatformOverview();
  }

  @Get('restaurant/:restaurantId')
  @Roles('ADMIN', 'RESTAURANT_OWNER')
  @ApiOperation({ summary: 'Get sales analytics for a restaurant' })
  async getRestaurantSales(@Param('restaurantId') restaurantId: string) {
    return this.analyticsService.getRestaurantSales(restaurantId);
  }
}
