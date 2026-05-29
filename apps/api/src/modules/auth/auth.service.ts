import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: any): Promise<any> {
    const user = await this.usersService.create({
      ...registerDto,
      passwordHash: registerDto.password,
    });
    return this.generateToken(user);
  }

  async login(loginDto: any): Promise<any> {
    const user = await this.usersService.findByEmail(loginDto.email);
    if (!user || user.passwordHash !== loginDto.password) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.generateToken(user);
  }

  private generateToken(user: any) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}
