import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, ForbiddenException, NotFoundException, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';

@ApiTags('Orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('orders')
export class OrdersController {
  constructor(@Inject(OrdersService) private readonly ordersService: OrdersService) {}

  @Get()
  @ApiOperation({ summary: 'Get orders filtered by user role' })
  @ApiQuery({ name: 'restaurantId', required: false })
  @ApiQuery({ name: 'driverId', required: false })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'type', required: false, enum: ['current', 'past'] })
  @ApiQuery({ name: 'search', required: false, type: String })
  async findAll(
    @CurrentUser() user: any,
    @Query('restaurantId') restaurantId?: string,
    @Query('driverId') driverId?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('type') type?: 'current' | 'past',
    @Query('search') search?: string,
  ) {
    const filters: any = {};
    
    if (user.role === 'CUSTOMER') {
      filters.userId = user.id;
    } else if (user.role === 'RESTAURANT_OWNER' || user.role === 'RESTAURANT_MANAGER') {
      if (!restaurantId && !user.restaurantId) {
        throw new ForbiddenException('Restaurant ID is required for restaurant roles');
      }
      filters.restaurantId = restaurantId || user.restaurantId;
    } else if (user.role === 'DRIVER') {
      filters.driverId = driverId || user.driverId || user.id;
    } else if (user.role === 'ADMIN') {
      if (restaurantId) filters.restaurantId = restaurantId;
      if (driverId) filters.driverId = driverId;
    }

    if (type) filters.type = type;
    if (search) filters.search = search;
    
    return this.ordersService.findAll(filters, {
      page: page ? Number(page) : 1,
      limit: limit ? Number(limit) : 10,
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order details by ID safely' })
  async findById(@CurrentUser() user: any, @Param('id') id: string) {
    const order = await this.ordersService.findById(id);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    if (user.role === 'CUSTOMER' && order.userId.toString() !== user.id) {
      throw new ForbiddenException('You can only view your own orders');
    }
    if ((user.role === 'RESTAURANT_OWNER' || user.role === 'RESTAURANT_MANAGER') && order.restaurantId.toString() !== user.restaurantId?.toString()) {
      throw new ForbiddenException('You can only view orders for your restaurant');
    }
    return order;
  }

  @Post(':id/reorder')
  @Roles('CUSTOMER')
  @ApiOperation({ summary: 'Reorder a past order' })
  async reorder(@CurrentUser() user: any, @Param('id') id: string) {
    return this.ordersService.reorder(user.id, id);
  }

  @Post()
  @Roles('CUSTOMER')
  @ApiOperation({ summary: 'Create a new order' })
  async create(@CurrentUser() user: any, @Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.createOrder(user.id, createOrderDto.addressId, createOrderDto.promoCode, createOrderDto.useWallet);
  }

  @Patch(':id/status')
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER', 'DRIVER')
  @ApiOperation({ summary: 'Update order status' })
  async updateStatus(@Param('id') id: string, @Body() updateDto: UpdateOrderStatusDto) {
    return this.ordersService.updateOrderStatus(id, updateDto.status, updateDto.estimatedPrepTime);
  }
}
