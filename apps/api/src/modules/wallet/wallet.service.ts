import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types, ClientSession } from 'mongoose';
import { WalletTransactionDocument, WalletTransactionType, WalletTransactionReason } from './schemas/wallet-transaction.schema';
import { UserDocument } from '../users/schemas/user.schema';

@Injectable()
export class WalletService {
  constructor(
    @InjectModel(WalletTransactionDocument.name) private transactionModel: Model<WalletTransactionDocument>,
    @InjectModel(UserDocument.name) private userModel: Model<UserDocument>,
  ) {}

  async getBalance(userId: string): Promise<number> {
    const user = await this.userModel.findById(userId).select('creditBalance').exec();
    return user?.creditBalance || 0;
  }

  async getTransactions(userId: string, page: number = 1, limit: number = 20) {
    const query = { userId: new Types.ObjectId(userId) };
    const total = await this.transactionModel.countDocuments(query);
    const items = await this.transactionModel.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async addFunds(userId: string, amount: number, reason: WalletTransactionReason, description?: string, referenceId?: string): Promise<WalletTransactionDocument> {
    if (amount <= 0) throw new BadRequestException('Amount must be greater than zero');

    // In production, we'd use a transaction session
    const user = await this.userModel.findByIdAndUpdate(
      userId,
      { $inc: { creditBalance: amount } },
      { new: true }
    ).exec();

    if (!user) throw new BadRequestException('User not found');

    const tx = new this.transactionModel({
      userId: new Types.ObjectId(userId),
      amount,
      type: WalletTransactionType.CREDIT,
      reason,
      description,
      referenceId,
      balanceAfter: user.creditBalance,
    });

    return tx.save();
  }

  async deductFunds(userId: string, amount: number, reason: WalletTransactionReason, description?: string, referenceId?: string): Promise<WalletTransactionDocument> {
    if (amount <= 0) throw new BadRequestException('Amount must be greater than zero');

    const user = await this.userModel.findById(userId).exec();
    if (!user) throw new BadRequestException('User not found');
    if (user.creditBalance < amount) throw new BadRequestException('Insufficient wallet balance');

    user.creditBalance -= amount;
    await user.save();

    const tx = new this.transactionModel({
      userId: new Types.ObjectId(userId),
      amount,
      type: WalletTransactionType.DEBIT,
      reason,
      description,
      referenceId,
      balanceAfter: user.creditBalance,
    });

    return tx.save();
  }
}
