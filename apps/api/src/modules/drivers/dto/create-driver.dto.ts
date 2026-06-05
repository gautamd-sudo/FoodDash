import { IsString, IsNumber, IsObject, ValidateNested, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class PersonalDetailsDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  dateOfBirth: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  address: string;
}

class VehicleInfoDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  make: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  model: string;

  @ApiProperty()
  @IsNumber()
  year: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  color: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  licensePlate: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  registrationNumber: string;
}

class DrivingLicenseDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  number: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  expiryDate: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  frontImageUrl: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  backImageUrl: string;
}

class IdentityDocumentsDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  type: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  number: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  frontImageUrl: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  backImageUrl: string;
}

class BankAccountDetailsDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  accountName: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  accountNumber: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  routingNumber: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  bankName: string;
}

export class CreateDriverDto {
  @ApiProperty()
  @ValidateNested()
  @Type(() => PersonalDetailsDto)
  personalDetails: PersonalDetailsDto;

  @ApiProperty()
  @ValidateNested()
  @Type(() => VehicleInfoDto)
  vehicleInfo: VehicleInfoDto;

  @ApiProperty()
  @ValidateNested()
  @Type(() => DrivingLicenseDto)
  drivingLicense: DrivingLicenseDto;

  @ApiProperty()
  @ValidateNested()
  @Type(() => IdentityDocumentsDto)
  identityDocuments: IdentityDocumentsDto;

  @ApiProperty()
  @ValidateNested()
  @Type(() => BankAccountDetailsDto)
  bankAccountDetails: BankAccountDetailsDto;
}
