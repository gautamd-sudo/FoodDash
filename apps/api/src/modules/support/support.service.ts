import { Injectable, NotFoundException, ForbiddenException, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { TicketDocument } from './schemas/ticket.schema';
import { TicketMessageDocument } from './schemas/ticket-message.schema';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { AddMessageDto } from './dto/add-message.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { SupportGateway } from './support.gateway';
import { TicketCategory, TicketStatus } from '@fooddash/types';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class SupportService {
  constructor(
    @InjectModel('Ticket') private ticketModel: Model<TicketDocument>,
    @InjectModel('TicketMessage') private messageModel: Model<TicketMessageDocument>,
    @Inject(SupportGateway) private supportGateway: SupportGateway,
    @Inject(EventEmitter2) private eventEmitter: EventEmitter2
  ) {}

  async createTicket(userId: string, dto: CreateTicketDto) {
    const ticket = new this.ticketModel({
      userId: new Types.ObjectId(userId),
      orderId: dto.orderId ? new Types.ObjectId(dto.orderId) : undefined,
      subject: dto.subject,
      description: dto.description,
      category: dto.category,
      priority: dto.priority,
    });
    const saved = await ticket.save();

    // Create the initial message
    const initialMessage = new this.messageModel({
      ticketId: saved._id,
      senderId: new Types.ObjectId(userId),
      senderRole: 'CUSTOMER',
      content: dto.description,
    });
    await initialMessage.save();

    // Optionally assign or notify agents
    this.eventEmitter.emit('ticket.created', { ticketId: saved._id.toString() });

    return saved;
  }

  async addMessage(ticketId: string, senderId: string, senderRole: string, dto: AddMessageDto) {
    const ticket = await this.ticketModel.findById(ticketId);
    if (!ticket) throw new NotFoundException('Ticket not found');

    const message = new this.messageModel({
      ticketId: new Types.ObjectId(ticketId),
      senderId: new Types.ObjectId(senderId),
      senderRole,
      content: dto.content,
      attachments: dto.attachments || [],
    });
    const savedMsg = await message.save();

    // Auto-reopen ticket if customer replies to a closed/resolved one
    if (senderRole === 'CUSTOMER' && (ticket.status === TicketStatus.RESOLVED || ticket.status === TicketStatus.CLOSED)) {
      ticket.status = TicketStatus.OPEN;
      await ticket.save();
      this.supportGateway.emitTicketUpdate(ticketId, { status: TicketStatus.OPEN });
    } else if (senderRole === 'AGENT' && ticket.status === TicketStatus.OPEN) {
      ticket.status = TicketStatus.WAITING_ON_CUSTOMER;
      await ticket.save();
      this.supportGateway.emitTicketUpdate(ticketId, { status: TicketStatus.WAITING_ON_CUSTOMER });
    }

    this.supportGateway.emitNewMessage(ticketId, savedMsg);

    return savedMsg;
  }

  async getTickets(filters: any, page: number = 1, limit: number = 10) {
    const query: any = {};
    if (filters.userId) query.userId = new Types.ObjectId(filters.userId);
    if (filters.status) query.status = filters.status;
    if (filters.category) query.category = filters.category;
    if (filters.assignedTo) query.assignedTo = new Types.ObjectId(filters.assignedTo);

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.ticketModel.find(query).sort({ updatedAt: -1 }).skip(skip).limit(limit).populate('userId', 'name email').populate('assignedTo', 'name email').exec(),
      this.ticketModel.countDocuments(query).exec()
    ]);

    return {
      data,
      total,
      page,
      pages: Math.ceil(total / limit)
    };
  }

  async getTicket(ticketId: string) {
    const ticket = await this.ticketModel.findById(ticketId).populate('userId', 'name email').populate('assignedTo', 'name email').exec();
    if (!ticket) throw new NotFoundException('Ticket not found');
    return ticket;
  }

  async getMessages(ticketId: string) {
    return this.messageModel.find({ ticketId: new Types.ObjectId(ticketId) }).sort({ createdAt: 1 }).populate('senderId', 'name').exec();
  }

  async updateTicket(ticketId: string, dto: UpdateTicketDto) {
    const ticket = await this.ticketModel.findById(ticketId);
    if (!ticket) throw new NotFoundException('Ticket not found');

    if (dto.status) ticket.status = dto.status;
    if (dto.priority) ticket.priority = dto.priority;
    if (dto.assignedTo) ticket.assignedTo = new Types.ObjectId(dto.assignedTo);

    const updated = await ticket.save();
    this.supportGateway.emitTicketUpdate(ticketId, updated);
    return updated;
  }
}
