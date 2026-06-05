import { Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { FraudService } from './fraud.service';

@ApiTags('Fraud Prevention')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('fraud')
export class FraudController {
  constructor(private readonly fraudService: FraudService) {}

  @Get('logs')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get recent fraud logs for admin monitoring' })
  async getLogs() {
    return this.fraudService.getRecentLogs();
  }

  @Patch('logs/:id/resolve')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Mark a fraud log as resolved' })
  async resolveLog(@Param('id') id: string) {
    return this.fraudService.resolveLog(id);
  }
}
