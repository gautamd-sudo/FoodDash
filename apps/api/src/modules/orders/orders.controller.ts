import { Controller, Get, Post, Patch, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { OrdersService } from './orders.service';
import { OrderStatus } from '@fooddash/types';

@ApiTags('Orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get('customer')
  @Roles('CUSTOMER')
  @ApiOperation({ summary: 'Get current customer orders' })
  async findMyOrders(@CurrentUser() user: any) {
    return this.ordersService.findByCustomer(user.id);
  }

  @Get('restaurant/:restaurantId')
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER')
  @ApiOperation({ summary: 'Get orders for a restaurant' })
  async findByRestaurant(@Param('restaurantId') restaurantId: string) {
    return this.ordersService.findByRestaurant(restaurantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order details by ID' })
  async findById(@Param('id') id: string) {
    return this.ordersService.findById(id);
  }

  @Post()
  @Roles('CUSTOMER')
  @ApiOperation({ summary: 'Create a new order' })
  async create(@CurrentUser() user: any, @Body() createDto: any) {
    return this.ordersService.create(user.id, createDto);
  }

  @Patch(':id/status')
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER', 'DRIVER')
  @ApiOperation({ summary: 'Update order status' })
  async updateStatus(@Param('id') id: string, @Body('status') status: OrderStatus) {
    return this.ordersService.updateStatus(id, status);
  }

  @Patch(':id/assign')
  @Roles('ADMIN', 'DRIVER')
  @ApiOperation({ summary: 'Assign driver to order' })
  async assignDriver(@Param('id') id: string, @Body('driverId') driverId: string) {
    return this.ordersService.assignDriver(id, driverId);
  }
}
