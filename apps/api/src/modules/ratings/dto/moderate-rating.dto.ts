import { IsString, IsNotEmpty, IsEnum } from 'class-validator';

export class ModerateRatingDto {
  @IsEnum(['PUBLISHED', 'FLAGGED', 'HIDDEN'])
  status: 'PUBLISHED' | 'FLAGGED' | 'HIDDEN';

  @IsString()
  @IsNotEmpty()
  moderatorNotes: string;
}
