import { Controller, Post, UseInterceptors, UploadedFile, UploadedFiles, UseGuards, Body, ParseFilePipe, MaxFileSizeValidator, FileTypeValidator, Inject } from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { MediaService } from './media.service';

@ApiTags('Media')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('media')
export class MediaController {
  constructor(@Inject(MediaService) private readonly mediaService: MediaService) {}

  @Post('upload')
  @ApiOperation({ summary: 'Upload a single image (logo, banner, profile)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
        folder: { type: 'string', example: 'restaurant_logos' }
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Image successfully uploaded' })
  @UseInterceptors(FileInterceptor('file'))
  async uploadSingle(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }), // 5MB
          new FileTypeValidator({ fileType: '.(png|jpeg|jpg|webp)' }),
        ],
      }),
    ) file: Express.Multer.File,
    @Body('folder') folder: string = 'general',
  ) {
    const url = await this.mediaService.uploadFile(file, folder);
    return { url };
  }

  @Post('upload-multiple')
  @ApiOperation({ summary: 'Upload multiple images or documents (menu items, driver documents)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: { type: 'array', items: { type: 'string', format: 'binary' } },
        folder: { type: 'string', example: 'menu_images' }
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Images successfully uploaded' })
  @UseInterceptors(FilesInterceptor('files', 10)) // Max 10 files
  async uploadMultiple(
    @UploadedFiles(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 10 * 1024 * 1024 }), // 10MB per file batch validation
          // FileTypeValidator for arrays is custom in NestJS, but we apply global validation or basic constraints
        ],
      }),
    ) files: Express.Multer.File[],
    @Body('folder') folder: string = 'general',
  ) {
    const urls = await this.mediaService.uploadMultipleFiles(files, folder);
    return { urls };
  }
}
