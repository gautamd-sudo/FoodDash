import { IsString, IsArray, IsNumber, IsOptional, IsObject, IsBoolean, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class TaxSettingsDto {
  @IsNumber()
  taxRate: number;

  @IsBoolean()
  isTaxInclusive: boolean;
}

export class CreateRestaurantDto {
  @IsString()
  name: string;

  @IsString()
  address: string;

  @IsArray()
  @IsString({ each: true })
  cuisineTypes: string[];

  @IsString()
  @IsOptional()
  imageUrl?: string;

  @IsNumber()
  @IsOptional()
  deliveryFee?: number;

  @IsNumber()
  @IsOptional()
  commissionRate?: number;

  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  etaMinutes?: number[];

  @IsObject()
  @IsOptional()
  location?: { type: string; coordinates: number[] };
}

export class UpdateRestaurantSettingsDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  imageUrl?: string;

  @IsString()
  @IsOptional()
  address?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  cuisineTypes?: string[];

  @IsNumber()
  @IsOptional()
  deliveryRadiusKm?: number;

  @IsBoolean()
  @IsOptional()
  isOpen?: boolean;

  @IsObject()
  @IsOptional()
  businessHours?: Record<string, { open: string; close: string; isClosed: boolean }>;

  @IsOptional()
  @ValidateNested()
  @Type(() => TaxSettingsDto)
  taxSettings?: TaxSettingsDto;
}
