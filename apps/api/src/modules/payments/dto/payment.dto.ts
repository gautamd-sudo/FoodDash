import { IsString, IsNumber, IsOptional, IsEnum } from 'class-validator';

export class CreatePaymentIntentDto {
  @IsString()
  orderId: string;

  @IsEnum(['STRIPE', 'RAZORPAY'])
  provider: string;

  @IsString()
  @IsOptional()
  currency?: string;
}

export class RefundPaymentDto {
  @IsString()
  orderId: string;

  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsString()
  @IsOptional()
  reason?: string;
}
