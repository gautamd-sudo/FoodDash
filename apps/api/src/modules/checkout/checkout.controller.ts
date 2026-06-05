import { Controller, Post, Body, UseGuards, Request, HttpCode, HttpStatus, Inject } from '@nestjs/common';
import { CheckoutService } from './checkout.service';
import { CheckoutPreviewDto } from './dto/checkout-preview.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('checkout')
@UseGuards(JwtAuthGuard)
export class CheckoutController {
  constructor(@Inject(CheckoutService) private readonly checkoutService: CheckoutService) {}

  @Post('preview')
  @HttpCode(HttpStatus.OK)
  previewCheckout(@Request() req: any, @Body() dto: CheckoutPreviewDto) {
    return this.checkoutService.previewCheckout(req.user.id, dto);
  }
}
