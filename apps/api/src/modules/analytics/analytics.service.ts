import { Injectable } from '@nestjs/common';
import { OrdersService } from '../orders/orders.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly ordersService: OrdersService) {}

  async getPlatformOverview(): Promise<any> {
    const orders = await this.ordersService.findAll();
    const totalEarnings = orders.reduce((sum, order) => sum + (order.total || 0), 0);
    const completedCount = orders.filter((o) => o.status === 'DELIVERED').length;

    return {
      totalOrders: orders.length,
      completedOrders: completedCount,
      totalEarnings,
      activeUsersCount: 150, // mock count
    };
  }

  async getRestaurantSales(restaurantId: string): Promise<any> {
    const orders = await this.ordersService.findByRestaurant(restaurantId);
    const sales = orders.reduce((sum, order) => sum + (order.total || 0), 0);

    return {
      restaurantId,
      totalOrders: orders.length,
      totalSales: sales,
    };
  }
}
