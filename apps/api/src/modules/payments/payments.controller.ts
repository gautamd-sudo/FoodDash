import { Controller, Post, Get, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { PaymentsService } from './payments.service';

@ApiTags('Payments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('charge')
  @Roles('CUSTOMER')
  @ApiOperation({ summary: 'Process payment charge' })
  async charge(@Body() createDto: any) {
    return this.paymentsService.createPayment(createDto);
  }

  @Post(':id/refund')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Process refund' })
  async refund(@Param('id') id: string) {
    return this.paymentsService.processRefund(id);
  }

  @Get('order/:orderId')
  @Roles('ADMIN', 'CUSTOMER')
  @ApiOperation({ summary: 'Get payment by order ID' })
  async findByOrder(@Param('orderId') orderId: string) {
    return this.paymentsService.findByOrderId(orderId);
  }
}
