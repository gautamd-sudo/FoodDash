import { Controller, Post, Body, Headers, UseGuards, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { PaymentsService } from './payments.service';
import { CreatePaymentIntentDto, RefundPaymentDto } from './dto/payment.dto';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(@Inject(PaymentsService) private readonly paymentsService: PaymentsService) {}

  @Post('intent')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create a payment intent for an order' })
  async createIntent(@CurrentUser() user: any, @Body() createDto: CreatePaymentIntentDto) {
    return this.paymentsService.createPaymentIntent(user.id, createDto);
  }

  @Post('refund')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'CUSTOMER_SUPPORT')
  @ApiOperation({ summary: 'Refund a payment intent' })
  async refund(@Body() refundDto: RefundPaymentDto) {
    return this.paymentsService.processRefund(refundDto);
  }

  @Post('webhooks/stripe')
  @ApiOperation({ summary: 'Stripe Webhook endpoint' })
  async stripeWebhook(
    @Headers('stripe-signature') signature: string,
    @Body() payload: any
  ) {
    await this.paymentsService.handleStripeWebhook(signature, payload);
    return { received: true };
  }

  @Post('webhooks/razorpay')
  @ApiOperation({ summary: 'Razorpay Webhook endpoint' })
  async razorpayWebhook(
    @Headers('x-razorpay-signature') signature: string,
    @Body() payload: any
  ) {
    await this.paymentsService.handleRazorpayWebhook(signature, payload);
    return { received: true };
  }
}
