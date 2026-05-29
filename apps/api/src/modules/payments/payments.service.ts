import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PaymentDocument } from './schemas/payment.schema';

@Injectable()
export class PaymentsService {
  constructor(@InjectModel(PaymentDocument.name) private paymentModel: Model<PaymentDocument>) {}

  async createPayment(createDto: any): Promise<PaymentDocument> {
    const newPayment = new this.paymentModel(createDto);
    return newPayment.save();
  }

  async findByOrderId(orderId: string): Promise<PaymentDocument | null> {
    return this.paymentModel.findOne({ orderId }).exec();
  }

  async processRefund(paymentId: string): Promise<PaymentDocument | null> {
    return this.paymentModel
      .findByIdAndUpdate(paymentId, { status: 'REFUNDED' }, { new: true })
      .exec();
  }
}
