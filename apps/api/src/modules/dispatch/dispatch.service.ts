import { Injectable, Logger } from '@nestjs/common';
import { OnEvent, EventEmitter2 } from '@nestjs/event-emitter';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { OrdersService } from '../orders/orders.service';
import { DriversService } from '../drivers/drivers.service';
import { RestaurantsService } from '../restaurants/restaurants.service';
import { RedisService } from '../../shared/redis/redis.service';
import { DispatchScoringService, DriverScoreFactors } from './dispatch-scoring.service';

@Injectable()
export class DispatchService {
  private readonly logger = new Logger(DispatchService.name);

  constructor(
    @InjectQueue('dispatch') private dispatchQueue: Queue,
    private ordersService: OrdersService,
    private driversService: DriversService,
    private restaurantsService: RestaurantsService,
    private redisService: RedisService,
    private dispatchScoringService: DispatchScoringService,
    private eventEmitter: EventEmitter2,
  ) {}

  @OnEvent('order.status.updated')
  async handleOrderStatusUpdated(payload: { orderId: string; status: string; metadata: any }) {
    if (payload.status === 'READY_FOR_PICKUP') {
      this.logger.log(`Order ${payload.orderId} is ready for pickup. Triggering dispatch flow.`);
      await this.matchDriverToOrder(payload.orderId);
    }
  }

  async matchDriverToOrder(orderId: string) {
    const order = await this.ordersService.findById(orderId);
    if (!order) {
      this.logger.error(`Order ${orderId} not found`);
      return;
    }

    const restaurant = await this.restaurantsService.findById(order.restaurantId.toString());
    if (!restaurant) {
      this.logger.error(`Restaurant ${order.restaurantId} not found`);
      return;
    }

    // Default restaurant location to city center if missing, or handle gracefully
    let centerLng = -122.4194;
    let centerLat = 37.7749;

    if (restaurant.location && restaurant.location.coordinates && restaurant.location.coordinates.length >= 2) {
      centerLng = restaurant.location.coordinates[0] || -122.4194;
      centerLat = restaurant.location.coordinates[1] || 37.7749;
    } else {
      this.logger.warn(`Restaurant ${restaurant._id} has no location, using default.`);
    }

    // 1. Find available drivers within radius using Redis Geospatial
    const searchRadiusKm = restaurant.deliveryRadiusKm || 5;
    
    // We get nearby drivers within radius
    const redisClient = this.redisService.getClient();
    // Use GEORADIUS or GEOSEARCH. GEOSEARCH is preferred in newer Redis.
    // GEORADIUS drivers_locations lng lat radius km WITHDIST ASC
    const nearbyRaw = await redisClient.georadius(
      'drivers_locations',
      centerLng,
      centerLat,
      searchRadiusKm,
      'km',
      'WITHDIST',
      'ASC'
    );

    // nearbyRaw is array of arrays: [ [ 'driverId', 'distance' ], ... ]
    
    const candidateDrivers: { driverId: string; factors: DriverScoreFactors }[] = [];
    
    for (const raw of nearbyRaw) {
      const [driverId, dist] = raw as [string, string];
      
      // 2. Check if driver is ONLINE
      const availability = await this.redisService.get(`driver:${driverId}:availability`);
      if (availability === 'ONLINE') {
        const driverDoc = await this.driversService.findById(driverId);
        if (driverDoc) {
          const workloadStr = await this.redisService.get(`driver:${driverId}:workload`);
          const workload = workloadStr ? parseInt(workloadStr, 10) : 0;
          
          const distanceKm = parseFloat(dist);
          // Roughly estimate ETA based on average speed (e.g. 40 km/h) = 1.5 mins per km
          const etaMinutes = distanceKm * 1.5;

          candidateDrivers.push({
            driverId,
            factors: {
              distanceKm,
              etaMinutes,
              rating: driverDoc.rating || 5.0,
              acceptanceRate: driverDoc.acceptanceRate || 100,
              workload,
            }
          });
        }
      }
    }

    if (candidateDrivers.length === 0) {
      this.logger.warn(`No online drivers found within ${searchRadiusKm}km for order ${orderId}`);
      // Could push a delayed job to retry dispatch in 30 seconds
      await this.dispatchQueue.add('assign-driver', { orderId }, { delay: 30000 });
      return;
    }

    // 3. Apply Scoring Model
    const scoredDrivers = this.dispatchScoringService.scoreDrivers(candidateDrivers);
    
    const topScore = scoredDrivers[0]?.score ?? 0;
    const topCandidateId = scoredDrivers[0]?.driverId ?? '';

    this.logger.log(`Found ${scoredDrivers.length} candidate drivers for order ${orderId}. Top score: ${topScore}`);

    // Analytics tracking via event emitter
    this.eventEmitter.emit('dispatch.scored', {
      orderId,
      candidatesCount: scoredDrivers.length,
      topCandidateId,
      topScore,
    });

    // Add job to queue with the list of candidate IDs ordered by score
    await this.dispatchQueue.add('assign-driver', {
      orderId,
      candidates: scoredDrivers.map(c => c.driverId),
      attempt: 0,
    });
  }
}
