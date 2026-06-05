import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuditLog, AuditLogDocumentType } from './schemas/audit-log.schema';

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(
    @InjectModel(AuditLog.name) private auditLogModel: Model<AuditLogDocumentType>,
  ) {}

  async createLog(data: Partial<AuditLog>) {
    try {
      const log = new this.auditLogModel(data);
      await log.save();
    } catch (error) {
      this.logger.error('Failed to create audit log', error);
    }
  }

  async getLogs(query: any) {
    const { role, userId, method, limit = 50, skip = 0 } = query;
    const filter: any = {};
    
    if (role) filter.role = role;
    if (userId) filter.userId = userId;
    if (method) filter.method = method;

    const [logs, total] = await Promise.all([
      this.auditLogModel.find(filter).sort({ createdAt: -1 }).skip(Number(skip)).limit(Number(limit)),
      this.auditLogModel.countDocuments(filter)
    ]);

    return { data: logs, total, limit: Number(limit), skip: Number(skip) };
  }
}
