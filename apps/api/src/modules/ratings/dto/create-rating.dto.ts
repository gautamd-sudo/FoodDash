import { IsString, IsNotEmpty, IsNumber, Min, Max, IsEnum, IsOptional } from 'class-validator';

export class CreateRatingDto {
  @IsString()
  @IsNotEmpty()
  orderId: string;

  @IsEnum(['RESTAURANT', 'DRIVER'])
  targetType: 'RESTAURANT' | 'DRIVER';

  @IsString()
  @IsNotEmpty()
  targetId: string;

  @IsNumber()
  @Min(1)
  @Max(5)
  score: number;

  @IsString()
  @IsOptional()
  comment?: string;
}
