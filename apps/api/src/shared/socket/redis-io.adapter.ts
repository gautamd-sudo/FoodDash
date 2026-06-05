import { IoAdapter } from '@nestjs/platform-socket.io';
import { ServerOptions } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { Redis } from 'ioredis';
import { ConfigService } from '@nestjs/config';
import { INestApplicationContext } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

export class RedisIoAdapter extends IoAdapter {
  private adapterConstructor: ReturnType<typeof createAdapter>;
  private configService: ConfigService;

  constructor(app: INestApplicationContext) {
    super(app);
    this.configService = app.get(ConfigService);
  }

  async connectToRedis(): Promise<void> {
    const host = this.configService.get<string>('redis.host', 'localhost');
    const port = this.configService.get<number>('redis.port', 6379);
    const password = this.configService.get<string>('redis.password');

    const pubClient = new Redis({ host, port, password });
    const subClient = pubClient.duplicate();

    this.adapterConstructor = createAdapter(pubClient, subClient);
  }

  createIOServer(port: number, options?: ServerOptions): any {
    const server = super.createIOServer(port, {
      ...options,
      cors: {
        origin: '*', // Configure properly in production
        methods: ['GET', 'POST'],
      },
    });

    server.adapter(this.adapterConstructor);

    // Authentication Middleware
    server.use((socket: any, next: (err?: Error) => void) => {
      const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.split(' ')[1];
      if (!token) {
        return next(new Error('Authentication error: Token not provided'));
      }
      
      try {
        const jwtSecret = this.configService.get<string>('jwt.secret') || 'default-secret';
        const payload = jwt.verify(token, jwtSecret);
        
        socket.user = payload; // Attach user to socket
        
        // Auto-join rooms based on roles
        if (socket.user.sub) {
          socket.join(`user_${socket.user.sub}`); // Default user room
        }
        
        if (socket.user.role === 'DRIVER') {
          socket.join('drivers_pool');
          socket.join(`driver_${socket.user.sub}`);
        } else if (socket.user.role === 'RESTAURANT') {
          // If restaurant, join restaurant room (assuming restaurantId is sub or handled later)
          // For now, join user id room
          socket.join(`restaurant_${socket.user.sub}`);
        } else if (socket.user.role === 'ADMIN') {
          socket.join('admins');
        }
        
        next();
      } catch (err) {
        next(new Error('Authentication error: Invalid token'));
      }
    });

    return server;
  }
}
