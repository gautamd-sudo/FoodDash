import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({ description: 'ID of the delivery address' })
  @IsString()
  addressId: string;

  @ApiPropertyOptional({ description: 'Optional promo code' })
  @IsOptional()
  @IsString()
  promoCode?: string;

  @ApiPropertyOptional({ description: 'Whether to use wallet balance' })
  @IsOptional()
  @IsBoolean()
  useWallet?: boolean;
}
