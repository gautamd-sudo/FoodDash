import { IsString, IsOptional, IsBoolean, IsNumber, IsMongoId, ValidateNested, IsArray } from 'class-validator';

export class CreateMenuCategoryDto {
  @IsMongoId()
  restaurantId: string;

  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  sortOrder?: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class UpdateMenuCategoryDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  sortOrder?: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class SortMenuCategoryDto {
  @IsMongoId()
  id: string;

  @IsNumber()
  sortOrder: number;
}

export class BulkSortMenuCategoriesDto {
  @IsArray()
  @ValidateNested({ each: true })
  categories: SortMenuCategoryDto[];
}
