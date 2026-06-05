import { WebSocketGateway, WebSocketServer, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger, Inject, UseGuards } from '@nestjs/common';
import { DriverAvailabilityStatus } from '@fooddash/types';
import { RedisService } from '../../shared/redis/redis.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
  namespace: '/drivers',
})
export class DriversGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger = new Logger('DriversGateway');

  constructor(@Inject(RedisService) private redisService: RedisService) {}

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('DRIVER_LOCATION_UPDATED')
  async handleUpdateLocation(
    @MessageBody() data: { driverId: string; lat: number; lng: number; bearing?: number },
    @ConnectedSocket() client: Socket,
  ) {
    // 1. Update Redis Cache immediately for high throughput
    await this.redisService.set(`driver:${data.driverId}:location`, JSON.stringify({
      lat: data.lat,
      lng: data.lng,
      bearing: data.bearing
    }));

    // Optional: Also geo-add to redis for geospatial queries (e.g., finding nearby drivers)
    const redisClient = this.redisService.getClient();
    await redisClient.geoadd('drivers_locations', data.lng, data.lat, data.driverId);

    // 2. Broadcast to admins/restaurants listening
    // Broadcast to the generic admins room
    this.server.to('admins').emit('DRIVER_LOCATION_UPDATED', { driverId: data.driverId, location: data });
    
    return { success: true };
  }

  notifyAvailabilityUpdate(driverId: string, availability: DriverAvailabilityStatus, location?: any) {
    const event = availability === 'ONLINE' ? 'DRIVER_ONLINE' : (availability === 'OFFLINE' ? 'DRIVER_OFFLINE' : 'DRIVER_AVAILABILITY_CHANGED');
    this.server.to('admins').emit(event, { driverId, availability, location });
    this.server.to('drivers_pool').emit(event, { driverId, availability, location });
  }

  notifyLocationUpdate(driverId: string, location: { lat: number; lng: number; bearing?: number }) {
    this.server.to('admins').emit('DRIVER_LOCATION_UPDATED', { driverId, location });
  }
}
