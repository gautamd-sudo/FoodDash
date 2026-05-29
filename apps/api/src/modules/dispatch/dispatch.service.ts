import { Injectable } from '@nestjs/common';
import { SocketGateway } from '../../shared/socket/socket.gateway';
import { DriversService } from '../drivers/drivers.service';
import { OrdersService } from '../orders/orders.service';

@Injectable()
export class DispatchService {
  constructor(
    private readonly driversService: DriversService,
    private readonly ordersService: OrdersService,
    private readonly socketGateway: SocketGateway,
  ) {}

  async matchDriverToOrder(orderId: string): Promise<any> {
    await this.ordersService.findById(orderId);
    await this.driversService.findOnlineDrivers();
    this.socketGateway.broadcast('order_available', { orderId });
    return { success: true, message: 'Dispatched broadcast to online drivers' };
  }

  async trackDriverLocation(driverId: string, location: any): Promise<void> {
    this.socketGateway.sendToRoom(`order-tracking:${driverId}`, 'driver_moved', location);
  }
}
