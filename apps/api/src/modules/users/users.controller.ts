import { Controller, Get, Patch, Post, Delete, Body, UseGuards, BadRequestException, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import * as bcrypt from 'bcrypt';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(@Inject(UsersService) private readonly usersService: UsersService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'Return current user profile data' })
  async getProfile(@CurrentUser() user: any) {
    return this.usersService.findById(user.id);
  }

  @Patch('profile')
  @ApiOperation({ summary: 'Update user profile' })
  @ApiResponse({ status: 200, description: 'Profile successfully updated' })
  async updateProfile(@CurrentUser() user: any, @Body() updateDto: UpdateProfileDto) {
    return this.usersService.update(user.id, updateDto);
  }

  @Patch('password')
  @ApiOperation({ summary: 'Change user password' })
  @ApiResponse({ status: 200, description: 'Password successfully changed' })
  async changePassword(@CurrentUser() user: any, @Body() changePasswordDto: ChangePasswordDto) {
    const currentUser = await this.usersService.findById(user.id);
    if (!currentUser) throw new BadRequestException('User not found');

    const isPasswordValid = await bcrypt.compare(changePasswordDto.oldPassword, currentUser.passwordHash);
    if (!isPasswordValid) throw new BadRequestException('Invalid old password');

    const saltRounds = 10;
    const newPasswordHash = await bcrypt.hash(changePasswordDto.newPassword, saltRounds);

    await this.usersService.changePassword(user.id, newPasswordHash);
    return { message: 'Password updated successfully' };
  }

  @Post('fcm-token')
  @ApiOperation({ summary: 'Register FCM device token' })
  async registerFcmToken(@CurrentUser() user: any, @Body() body: { token: string }) {
    if (!body.token) throw new BadRequestException('Token is required');
    await this.usersService.addFcmToken(user.id, body.token);
    return { message: 'Token registered successfully' };
  }

  @Delete('fcm-token')
  @ApiOperation({ summary: 'Unregister FCM device token' })
  async unregisterFcmToken(@CurrentUser() user: any, @Body() body: { token: string }) {
    if (!body.token) throw new BadRequestException('Token is required');
    await this.usersService.removeFcmToken(user.id, body.token);
    return { message: 'Token removed successfully' };
  }
}
