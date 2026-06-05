import { Controller, Get, Query, Param, UseGuards, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { RecommendationsService } from './recommendations.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Recommendations')
@Controller('recommendations')
export class RecommendationsController {
  constructor(@Inject(RecommendationsService) private readonly recommendationsService: RecommendationsService) {}

  @Get('popular/restaurants')
  @ApiOperation({ summary: 'Get popular restaurants' })
  @ApiQuery({ name: 'lat', required: false, type: Number })
  @ApiQuery({ name: 'lng', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getPopularRestaurants(
    @Query('lat') lat: number,
    @Query('lng') lng: number,
    @Query('limit') limit: number
  ) {
    return this.recommendationsService.getPopularRestaurants(
      lat ? Number(lat) : undefined,
      lng ? Number(lng) : undefined,
      limit ? Number(limit) : 10
    );
  }

  @Get('trending/dishes')
  @ApiOperation({ summary: 'Get trending dishes' })
  @ApiQuery({ name: 'restaurantId', required: false, type: String })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getTrendingDishes(
    @Query('restaurantId') restaurantId: string,
    @Query('limit') limit: number
  ) {
    return this.recommendationsService.getTrendingDishes(
      restaurantId,
      limit ? Number(limit) : 10
    );
  }

  @Get('frequently-bought-together/:menuItemId')
  @ApiOperation({ summary: 'Get items frequently ordered with the given menu item' })
  async getFrequentlyOrderedTogether(@Param('menuItemId') menuItemId: string) {
    return this.recommendationsService.getFrequentlyOrderedTogether(menuItemId);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('personalized')
  @ApiOperation({ summary: 'Get personalized restaurant recommendations for the logged-in user' })
  @ApiQuery({ name: 'lat', required: false, type: Number })
  @ApiQuery({ name: 'lng', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getPersonalized(
    @CurrentUser() user: any,
    @Query('lat') lat: number,
    @Query('lng') lng: number,
    @Query('limit') limit: number
  ) {
    return this.recommendationsService.getPersonalizedRecommendations(
      user.id,
      lat ? Number(lat) : undefined,
      lng ? Number(lng) : undefined,
      limit ? Number(limit) : 10
    );
  }
}
