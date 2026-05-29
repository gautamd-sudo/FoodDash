import { Controller, Post, Body, Param, Patch, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { PromotionsService } from './promotions.service';

@ApiTags('Promotions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('promotions')
export class PromotionsController {
  constructor(private readonly promotionsService: PromotionsService) {}

  @Post()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Create a new promotion code' })
  async create(@Body() createDto: any) {
    return this.promotionsService.create(createDto);
  }

  @Post('validate')
  @Roles('CUSTOMER')
  @ApiOperation({ summary: 'Validate promo code for order' })
  async validate(@Body('code') code: string) {
    return this.promotionsService.validatePromoCode(code);
  }

  @Patch(':id/deactivate')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Deactivate promo code' })
  async deactivate(@Param('id') id: string) {
    return this.promotionsService.deactivate(id);
  }
}
