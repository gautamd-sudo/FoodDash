import { Injectable, Inject } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class AdminService {
  constructor(@Inject(UsersService) private readonly usersService: UsersService) {}

  async suspendUser(userId: string): Promise<any> {
    await this.usersService.findById(userId);
    return { success: true, message: `User ${userId} suspended` };
  }

  async getSystemSettings(): Promise<any> {
    return {
      maintenanceMode: false,
      driverAcceptanceTimeout: 30, // seconds
      baseCommissionRate: 0.15,
    };
  }
}
