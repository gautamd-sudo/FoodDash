import { Controller, Post, Get, Body, Param, UseGuards, Inject, ValidationPipe, UsePipes } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RatingsService } from './ratings.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { FlagRatingDto } from './dto/flag-rating.dto';
import { ModerateRatingDto } from './dto/moderate-rating.dto';

@ApiTags('Ratings')
@Controller('ratings')
export class RatingsController {
  constructor(@Inject(RatingsService) private readonly ratingsService: RatingsService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('CUSTOMER')
  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  @ApiOperation({ summary: 'Submit a new review/rating' })
  async create(@CurrentUser() user: any, @Body() createDto: CreateRatingDto) {
    return this.ratingsService.create(user.id, createDto);
  }

  @Get('target/:targetId')
  @ApiOperation({ summary: 'Get ratings for a restaurant or driver target' })
  async findByTarget(@Param('targetId') targetId: string) {
    return this.ratingsService.findByTarget(targetId);
  }

  @Get('stats/:targetId')
  @ApiOperation({ summary: 'Get rating statistics for a target' })
  async getStats(@Param('targetId') targetId: string) {
    return this.ratingsService.getStats(targetId);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post(':id/flag')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  @ApiOperation({ summary: 'Flag a rating for moderation' })
  async flagRating(
    @Param('id') id: string,
    @Body() flagDto: FlagRatingDto,
  ) {
    return this.ratingsService.flagRating(id, flagDto.reason);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Get('flagged')
  @ApiOperation({ summary: 'Get all flagged ratings (Admin Only)' })
  async getFlaggedRatings() {
    return this.ratingsService.getFlaggedRatings();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Post(':id/moderate')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  @ApiOperation({ summary: 'Moderate a flagged rating (Admin Only)' })
  async moderateRating(
    @Param('id') id: string,
    @Body() moderateDto: ModerateRatingDto,
  ) {
    return this.ratingsService.moderateRating(id, moderateDto.status, moderateDto.moderatorNotes);
  }
}
