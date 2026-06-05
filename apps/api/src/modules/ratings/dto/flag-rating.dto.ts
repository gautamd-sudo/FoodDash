import { IsString, IsNotEmpty } from 'class-validator';

export class FlagRatingDto {
  @IsString()
  @IsNotEmpty()
  reason: string;
}
