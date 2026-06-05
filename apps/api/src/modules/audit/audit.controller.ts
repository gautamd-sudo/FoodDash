import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { AuditService } from './audit.service';

@ApiTags('Audit Logging')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('audit')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Get('logs')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get paginated and filtered audit logs' })
  async getLogs(
    @Query('role') role?: string,
    @Query('userId') userId?: string,
    @Query('method') method?: string,
    @Query('limit') limit?: number,
    @Query('skip') skip?: number,
  ) {
    return this.auditService.getLogs({ role, userId, method, limit, skip });
  }
}
