import { Controller, Post, Get, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RatingsService } from './ratings.service';

@ApiTags('Ratings')
@Controller('ratings')
export class RatingsController {
  constructor(private readonly ratingsService: RatingsService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('CUSTOMER')
  @Post()
  @ApiOperation({ summary: 'Submit a new review/rating' })
  async create(@CurrentUser() user: any, @Body() createDto: any) {
    return this.ratingsService.create(user.id, createDto);
  }

  @Get('target/:targetId')
  @ApiOperation({ summary: 'Get ratings for a restaurant or driver target' })
  async findByTarget(@Param('targetId') targetId: string) {
    return this.ratingsService.findByTarget(targetId);
  }
}
