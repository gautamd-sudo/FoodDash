import { IsEnum, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OrderStatus } from '@fooddash/types';

export class UpdateOrderStatusDto {
  @ApiProperty({ enum: ['PLACED', 'CONFIRMED', 'PREPARING', 'READY_FOR_PICKUP', 'PICKED_UP', 'ON_THE_WAY', 'DELIVERED', 'CANCELLED'] })
  @IsEnum(['PLACED', 'CONFIRMED', 'PREPARING', 'READY_FOR_PICKUP', 'PICKED_UP', 'ON_THE_WAY', 'DELIVERED', 'CANCELLED'])
  status: OrderStatus;

  @ApiPropertyOptional({ description: 'Estimated preparation time in minutes' })
  @IsOptional()
  @IsNumber()
  estimatedPrepTime?: number;
}
