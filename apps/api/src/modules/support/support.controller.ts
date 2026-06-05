import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, ForbiddenException } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { SupportService } from './support.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { AddMessageDto } from './dto/add-message.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';

@ApiTags('Support')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('support/tickets')
export class SupportController {
  constructor(private readonly supportService: SupportService) {}

  @Post()
  @Roles('CUSTOMER', 'RESTAURANT_OWNER', 'DRIVER')
  @ApiOperation({ summary: 'Create a new support ticket' })
  async createTicket(@CurrentUser() user: any, @Body() dto: CreateTicketDto) {
    return this.supportService.createTicket(user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get tickets' })
  async getTickets(
    @CurrentUser() user: any,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('status') status?: string,
    @Query('category') category?: string
  ) {
    const filters: any = {};
    if (status) filters.status = status;
    if (category) filters.category = category;

    if (user.role !== 'ADMIN' && user.role !== 'SUPPORT_AGENT') {
      filters.userId = user.id;
    }

    return this.supportService.getTickets(filters, page ? Number(page) : 1, limit ? Number(limit) : 10);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get ticket details' })
  async getTicket(@CurrentUser() user: any, @Param('id') id: string) {
    const ticket = await this.supportService.getTicket(id);
    if (user.role !== 'ADMIN' && user.role !== 'SUPPORT_AGENT' && ticket.userId._id.toString() !== user.id) {
      throw new ForbiddenException('Access denied');
    }
    return ticket;
  }

  @Get(':id/messages')
  @ApiOperation({ summary: 'Get ticket messages' })
  async getMessages(@CurrentUser() user: any, @Param('id') id: string) {
    const ticket = await this.supportService.getTicket(id);
    if (user.role !== 'ADMIN' && user.role !== 'SUPPORT_AGENT' && ticket.userId._id.toString() !== user.id) {
      throw new ForbiddenException('Access denied');
    }
    return this.supportService.getMessages(id);
  }

  @Post(':id/messages')
  @ApiOperation({ summary: 'Add message to ticket' })
  async addMessage(@CurrentUser() user: any, @Param('id') id: string, @Body() dto: AddMessageDto) {
    const ticket = await this.supportService.getTicket(id);
    if (user.role !== 'ADMIN' && user.role !== 'SUPPORT_AGENT' && ticket.userId._id.toString() !== user.id) {
      throw new ForbiddenException('Access denied');
    }
    const role = (user.role === 'ADMIN' || user.role === 'SUPPORT_AGENT') ? 'AGENT' : 'CUSTOMER';
    return this.supportService.addMessage(id, user.id, role, dto);
  }

  @Patch(':id')
  @Roles('ADMIN', 'SUPPORT_AGENT')
  @ApiOperation({ summary: 'Update ticket (Admin/Agent only)' })
  async updateTicket(@Param('id') id: string, @Body() dto: UpdateTicketDto) {
    return this.supportService.updateTicket(id, dto);
  }
}
