import { IsString, IsNumber, IsOptional, IsEnum, IsBoolean, IsDateString, IsMongoId } from 'class-validator';
import { PromotionType } from '../schemas/promotion.schema';

export class CreatePromotionDto {
  @IsString()
  code: string;

  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(PromotionType)
  type: PromotionType;

  @IsNumber()
  value: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsNumber()
  @IsOptional()
  minOrderAmount?: number;

  @IsNumber()
  @IsOptional()
  maxDiscount?: number;

  @IsDateString()
  @IsOptional()
  expiryDate?: Date;

  @IsDateString()
  @IsOptional()
  startDate?: Date;

  @IsNumber()
  @IsOptional()
  totalUsageLimit?: number;

  @IsNumber()
  @IsOptional()
  perUserLimit?: number;

  @IsMongoId()
  @IsOptional()
  restaurantId?: string;
}

export class UpdatePromotionDto extends CreatePromotionDto {}
