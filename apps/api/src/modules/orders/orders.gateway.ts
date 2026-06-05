import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable, Logger } from '@nestjs/common';
import { CustomMetricsService } from '../observability/custom-metrics.service';
import { OrdersService } from './orders.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
@Injectable()
export class OrdersGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(OrdersGateway.name);

  constructor(
    private readonly ordersService: OrdersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly metricsService: CustomMetricsService
  ) {}

  afterInit() {
    this.logger.log('OrdersGateway initialized');
  }

  handleConnection(client: Socket) {
    try {
      const token = client.handshake.headers.authorization?.split(' ')[1];
      if (!token) throw new Error('No token provided');

      const payload = this.jwtService.verify(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });

      client.data.user = payload;

      this.logger.log(`Client authenticated and connected: ${client.id} (User: ${payload.sub})`);
      this.metricsService.trackSocketEvent('connection', 'success');

      // Join rooms based on role
      const role = payload.role;
      if (role === 'admin') {
        client.join('admins');
      } else if (role === 'user') {
        client.join(`user_${payload.sub}`);
      }
    } catch (error) {
      this.logger.error(`Client connection failed: ${client.id}`);
      this.metricsService.trackSocketEvent('connection', 'error');
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    this.metricsService.trackSocketEvent('disconnect', 'success');
  }

  @SubscribeMessage('joinRestaurantRoom')
  handleJoinRestaurantRoom(
    @MessageBody() data: { restaurantId: string },
    @ConnectedSocket() client: Socket,
  ) {
    const room = `restaurant_${data.restaurantId}`;
    client.join(room);
    this.logger.log(`Client ${client.id} joined room ${room}`);
    return { event: 'joinedRoom', data: room };
  }

  emitNewOrder(restaurantId: string, order: any) {
    this.server.to(`restaurant_${restaurantId}`).emit('newOrder', order);
  }

  emitOrderStatusUpdated(restaurantId: string, order: any) {
    this.server.to(`restaurant_${restaurantId}`).emit('orderStatusUpdated', order);
    
    // Also broadcast to admins/users based on specific status events
    const status = order.status;
    let eventName = null;
    
    switch (status) {
      case 'READY_FOR_PICKUP':
        eventName = 'ORDER_ASSIGNED'; // Or trigger logic to dispatch
        break;
      case 'ACCEPTED':
        eventName = 'ORDER_ACCEPTED';
        break;
      case 'PICKED_UP':
        eventName = 'ORDER_PICKED_UP';
        break;
      case 'DELIVERED':
        eventName = 'ORDER_DELIVERED';
        break;
    }

    if (eventName) {
      this.server.to('admins').emit(eventName, order);
      if (order.userId) {
        this.server.to(`user_${order.userId}`).emit(eventName, order);
      }
    }
  }
}
