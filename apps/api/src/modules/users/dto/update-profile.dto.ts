import { IsString, IsOptional, IsObject } from 'class-validator';

export class UpdateProfileDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  avatarUrl?: string;

  @IsObject()
  @IsOptional()
  notificationPreferences?: {
    push: boolean;
    email: boolean;
    sms: boolean;
  };

  @IsObject()
  @IsOptional()
  settings?: {
    language: string;
    theme: string;
  };
}
