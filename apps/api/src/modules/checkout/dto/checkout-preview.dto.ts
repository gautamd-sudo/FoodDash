import { IsOptional, IsString, IsMongoId, IsBoolean } from 'class-validator';

export class CheckoutPreviewDto {
  @IsOptional()
  @IsMongoId()
  addressId?: string;

  @IsOptional()
  @IsString()
  promoCode?: string;

  @IsOptional()
  @IsBoolean()
  useWallet?: boolean;
}
