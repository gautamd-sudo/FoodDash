import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { DriverAvailabilityStatus } from '@fooddash/types';

export class UpdateDriverAvailabilityDto {
  @ApiProperty({ enum: ['OFFLINE', 'ONLINE', 'BUSY', 'ON_DELIVERY'] })
  @IsEnum(['OFFLINE', 'ONLINE', 'BUSY', 'ON_DELIVERY'])
  availability: DriverAvailabilityStatus;
}
