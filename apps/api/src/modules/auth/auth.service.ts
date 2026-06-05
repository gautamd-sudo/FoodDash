import { Injectable, UnauthorizedException, BadRequestException, Logger, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { TokenRefreshDto } from './dto/refresh-token.dto';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(@Inject(UsersService) private readonly usersService: UsersService,
    @Inject(JwtService) private readonly jwtService: JwtService,
    @Inject(ConfigService) private readonly configService: ConfigService,
    @Inject(EventEmitter2) private readonly eventEmitter: EventEmitter2,
  ) {}

  async register(registerDto: RegisterDto): Promise<any> {
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(registerDto.password, saltRounds);

    const user = await this.usersService.create({
      ...registerDto,
      passwordHash,
    });
    
    this.logger.log(`[MOCK] Sending verification email to ${user.email}`);

    this.eventEmitter.emit('user.registered', {
      userId: user.id,
      referralCode: registerDto.referralCode
    });

    return this.generateTokens(user);
  }

  async login(loginDto: LoginDto): Promise<any> {
    const user = await this.usersService.findByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.generateTokens(user);
  }

  async logout(userId: string) {
    await this.usersService.update(userId, { refreshToken: null });
    return { message: 'Logged out successfully' };
  }

  async refreshTokens(tokenRefreshDto: TokenRefreshDto): Promise<any> {
    try {
      const decoded = this.jwtService.verify(tokenRefreshDto.refreshToken, {
        secret: this.configService.get<string>('jwt.refreshSecret', 'fooddash-refresh-secret'),
      });

      const user = await this.usersService.findById(decoded.sub);
      if (!user || user.refreshToken !== tokenRefreshDto.refreshToken) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      return this.generateTokens(user);
    } catch (e) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.usersService.findByEmail(forgotPasswordDto.email);
    if (user) {
      const resetToken = 'mock-reset-token-for-' + user.id;
      this.logger.log(`[MOCK] Sending reset password email to ${user.email} with token: ${resetToken}`);
    }
    return { message: 'If an account exists, a reset link has been sent' };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const tokenParts = resetPasswordDto.token.split('-for-');
    if (tokenParts.length !== 2) {
      throw new BadRequestException('Invalid token');
    }
    const userId = tokenParts[1] as string;
    
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new BadRequestException('Invalid token');
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(resetPasswordDto.newPassword, saltRounds);

    await this.usersService.update(user.id, { passwordHash });
    
    return { message: 'Password reset successfully' };
  }

  private async generateTokens(user: any) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    
    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get<string>('jwt.refreshSecret', 'fooddash-refresh-secret'),
      expiresIn: '7d',
    });

    await this.usersService.update(user.id, { refreshToken });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    };
  }
}
