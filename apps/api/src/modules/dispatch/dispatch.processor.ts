import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger, Inject } from '@nestjs/common';
import { Job, Queue } from 'bullmq';
import { InjectQueue } from '@nestjs/bullmq';
import { OrdersService } from '../orders/orders.service';
import { DriversGateway } from '../drivers/drivers.gateway';
import { RedisService } from '../../shared/redis/redis.service';

@Processor('dispatch')
export class DispatchProcessor extends WorkerHost {
  private readonly logger = new Logger(DispatchProcessor.name);

  constructor(
    @InjectQueue('dispatch') private dispatchQueue: Queue,
    private ordersService: OrdersService,
    private driversGateway: DriversGateway,
    private redisService: RedisService,
  ) {
    super();
  }

  async process(job: Job<any, any, string>): Promise<any> {
    switch (job.name) {
      case 'assign-driver':
        return this.handleAssignDriver(job.data);
      case 'check-assignment':
        return this.handleCheckAssignment(job.data);
      default:
        this.logger.warn(`Unknown job name: ${job.name}`);
    }
  }

  async handleAssignDriver(data: { orderId: string; candidates: string[]; attempt: number }) {
    const { orderId, candidates, attempt } = data;

    // Check if order is already assigned or cancelled
    const order = await this.ordersService.findById(orderId);
    if (!order || order.status !== 'READY_FOR_PICKUP') {
      this.logger.log(`Order ${orderId} no longer needs dispatching.`);
      return;
    }
    
    if (order.driverId) {
      this.logger.log(`Order ${orderId} already assigned to driver ${order.driverId}.`);
      return;
    }

    if (!candidates || candidates.length === 0) {
      this.logger.warn(`No more candidates for order ${orderId}. Re-initiating dispatch soon.`);
      // Retry full dispatch discovery in 30 seconds
      await this.dispatchQueue.add('assign-driver', { orderId }, { delay: 30000 });
      return;
    }

    // Get the nearest candidate
    const targetDriverId = candidates[0];

    // Check availability again just in case
    const availability = await this.redisService.get(`driver:${targetDriverId}:availability`);
    if (availability !== 'ONLINE') {
      // Driver is no longer online, skip to next
      this.logger.log(`Driver ${targetDriverId} is no longer ONLINE, skipping.`);
      await this.dispatchQueue.add('assign-driver', {
        orderId,
        candidates: candidates.slice(1),
        attempt: attempt + 1
      });
      return;
    }

    this.logger.log(`Offering order ${orderId} to driver ${targetDriverId}`);
    
    // Emit socket event to the driver to show the "Incoming Request Modal"
    this.driversGateway.server.emit(`driverOffer_${targetDriverId}`, {
      orderId,
      restaurantId: order.restaurantId,
      deliveryAddress: order.deliveryAddress,
      subtotal: order.subtotal,
      total: order.total,
    });

    // Schedule check-assignment job in 30 seconds
    await this.dispatchQueue.add('check-assignment', {
      orderId,
      offeredDriverId: targetDriverId,
      candidates,
      attempt,
    }, { delay: 30000 });
  }

  async handleCheckAssignment(data: { orderId: string; offeredDriverId: string; candidates: string[]; attempt: number }) {
    const { orderId, offeredDriverId, candidates, attempt } = data;

    const order = await this.ordersService.findById(orderId);
    if (!order) return;

    // If order was assigned to this exact driver, great!
    if (order.driverId && order.driverId.toString() === offeredDriverId) {
      this.logger.log(`Driver ${offeredDriverId} successfully accepted order ${orderId}.`);
      return;
    }

    // If order was assigned to someone else (rare edge case), we're done
    if (order.driverId) {
      this.logger.log(`Order ${orderId} was assigned to a different driver (${order.driverId}).`);
      return;
    }

    // Driver ignored or rejected the offer. Move to next candidate.
    this.logger.log(`Driver ${offeredDriverId} did not accept order ${orderId}. Offering to next candidate.`);
    
    // Optionally emit event to driver to hide the modal
    this.driversGateway.server.emit(`driverOfferExpired_${offeredDriverId}`, { orderId });

    await this.dispatchQueue.add('assign-driver', {
      orderId,
      candidates: candidates.slice(1), // Remove the one we just tried
      attempt: attempt + 1
    });
  }
}
