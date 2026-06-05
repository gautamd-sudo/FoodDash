import { IsString, IsNumber, IsBoolean, IsMongoId, IsOptional, IsArray, ValidateNested, IsObject } from 'class-validator';
import { Type } from 'class-transformer';

class ModifierOptionDto {
  @IsString()
  name: string;

  @IsNumber()
  price: number;

  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean;
}

export class ModifierGroupDto {
  @IsString()
  name: string;

  @IsBoolean()
  @IsOptional()
  isRequired?: boolean;

  @IsNumber()
  @IsOptional()
  minSelections?: number;

  @IsNumber()
  @IsOptional()
  maxSelections?: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ModifierOptionDto)
  options: ModifierOptionDto[];
}

export class NutritionalInfoDto {
  @IsNumber()
  @IsOptional()
  calories?: number;

  @IsNumber()
  @IsOptional()
  protein?: number;

  @IsNumber()
  @IsOptional()
  carbs?: number;

  @IsNumber()
  @IsOptional()
  fats?: number;
}

export class CreateMenuItemDto {
  @IsMongoId()
  restaurantId: string;

  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  price: number;

  @IsString()
  @IsOptional()
  imageUrl?: string;

  @IsMongoId()
  category: string;

  @IsNumber()
  @IsOptional()
  preparationTimeMinutes?: number;

  @IsObject()
  @IsOptional()
  @ValidateNested()
  @Type(() => NutritionalInfoDto)
  nutritionalInfo?: NutritionalInfoDto;

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ModifierGroupDto)
  variants?: ModifierGroupDto[];

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ModifierGroupDto)
  addons?: ModifierGroupDto[];
}

export class UpdateMenuItemDto extends CreateMenuItemDto {
  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean;
}
