import { Controller, Post, Param, UseGuards, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { DispatchService } from './dispatch.service';

@ApiTags('Dispatch')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('dispatch')
export class DispatchController {
  constructor(@Inject(DispatchService) private readonly dispatchService: DispatchService) {}

  @Post(':orderId/match')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Trigger driver match search for an order' })
  async triggerMatch(@Param('orderId') orderId: string) {
    return this.dispatchService.matchDriverToOrder(orderId);
  }
}
