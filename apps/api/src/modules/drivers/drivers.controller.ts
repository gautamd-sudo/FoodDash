import { Controller, Get, Post, Patch, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { DriversService } from './drivers.service';

@ApiTags('Drivers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('DRIVER', 'ADMIN')
@Controller('drivers')
export class DriversController {
  constructor(private readonly driversService: DriversService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get current driver profile details' })
  async getProfile(@CurrentUser() user: any) {
    return this.driversService.findByUserId(user.id);
  }

  @Post('register')
  @ApiOperation({ summary: 'Register as a driver' })
  async register(@CurrentUser() user: any, @Body() createDto: any) {
    return this.driversService.create(user.id, createDto);
  }

  @Patch('online')
  @ApiOperation({ summary: 'Toggle online/offline status' })
  async toggleOnline(@CurrentUser() user: any, @Body('isOnline') isOnline: boolean) {
    return this.driversService.updateOnlineStatus(user.id, isOnline);
  }

  @Patch('location')
  @ApiOperation({ summary: 'Update driver real-time GPS coordinates' })
  async updateLocation(
    @CurrentUser() user: any,
    @Body() locationDto: { lat: number; lng: number; bearing?: number },
  ) {
    return this.driversService.updateLocation(user.id, locationDto);
  }
}
