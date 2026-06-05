import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { DriversService } from './drivers.service';
import { CreateDriverDto } from './dto/create-driver.dto';
import { UpdateDriverStatusDto } from './dto/update-driver-status.dto';
import { DriverStatus, DriverAvailabilityStatus } from '@fooddash/types';

@ApiTags('Drivers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('drivers')
export class DriversController {
  constructor(@Inject(DriversService) private readonly driversService: DriversService) {}

  @Get('profile')
  @Roles('DRIVER')
  @ApiOperation({ summary: 'Get current driver profile details' })
  async getProfile(@CurrentUser() user: any) {
    return this.driversService.findByUserId(user.id);
  }

  @Post('register')
  @Roles('DRIVER')
  @ApiOperation({ summary: 'Register as a driver' })
  async register(@CurrentUser() user: any, @Body() createDto: CreateDriverDto) {
    return this.driversService.create(user.id, createDto);
  }

  @Patch('availability')
  @Roles('DRIVER')
  @ApiOperation({ summary: 'Update driver availability status' })
  async updateAvailability(
    @CurrentUser() user: any,
    @Body('availability') availability: DriverAvailabilityStatus,
  ) {
    return this.driversService.updateAvailability(user.id, availability);
  }

  @Patch('location')
  @Roles('DRIVER')
  @ApiOperation({ summary: 'Update driver real-time GPS coordinates' })
  async updateLocation(
    @CurrentUser() user: any,
    @Body() locationDto: { lat: number; lng: number; bearing?: number },
  ) {
    return this.driversService.updateLocation(user.id, locationDto);
  }

  // Admin APIs
  @Get('admin/all')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get all drivers' })
  @ApiQuery({ name: 'status', required: false })
  async getAllDrivers(@Query('status') status?: DriverStatus) {
    return this.driversService.findAll(status);
  }

  @Get('admin/:id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get driver by ID' })
  async getDriverById(@Param('id') id: string) {
    return this.driversService.findById(id);
  }

  @Patch('admin/:id/status')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Update driver approval status' })
  async updateDriverStatus(
    @Param('id') id: string,
    @Body() updateDto: UpdateDriverStatusDto,
  ) {
    return this.driversService.updateStatus(id, updateDto);
  }
}
