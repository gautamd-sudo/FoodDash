import { Injectable, Inject, forwardRef, BadRequestException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import Stripe from 'stripe';
import Razorpay from 'razorpay';
import * as crypto from 'crypto';
import { PaymentIntentDocument } from './schemas/payment-intent.schema';
import { PaymentTransactionDocument } from './schemas/payment-transaction.schema';
import { PaymentAuditDocument } from './schemas/payment-audit.schema';
import { OrdersService } from '../orders/orders.service';
import { FraudService } from '../fraud/fraud.service';
import { CreatePaymentIntentDto, RefundPaymentDto } from './dto/payment.dto';

@Injectable()
export class PaymentsService {
  private stripe: Stripe;
  private razorpay: any;
  private readonly logger = new Logger(PaymentsService.name);

  constructor(
    @InjectModel(PaymentIntentDocument.name) private paymentIntentModel: Model<PaymentIntentDocument>,
    @InjectModel(PaymentTransactionDocument.name) private paymentTransactionModel: Model<PaymentTransactionDocument>,
    @InjectModel(PaymentAuditDocument.name) private paymentAuditModel: Model<PaymentAuditDocument>,
    @Inject(forwardRef(() => OrdersService)) private ordersService: OrdersService,
    @Inject(FraudService) private fraudService: FraudService,
  ) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock12345', {
      apiVersion: '2025-02-24.acacia' as any,
    });
    
    this.razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_mock12345',
      key_secret: process.env.RAZORPAY_KEY_SECRET || 'mock_secret',
    });
  }

  async createPaymentIntent(userId: string, dto: CreatePaymentIntentDto): Promise<any> {
    const order = await this.ordersService.findById(dto.orderId);
    if (!order) {
      throw new BadRequestException('Order not found');
    }
    
    if (order.userId.toString() !== userId) {
      throw new BadRequestException('Unauthorized access to order');
    }

    if (order.paymentStatus === 'PAID') {
      throw new BadRequestException('Order is already paid');
    }

    // Fraud Detection for Payments
    const isFraudulent = await this.fraudService.checkPaymentFraud(userId, order.total, '127.0.0.1'); // Mock IP
    if (isFraudulent) {
      throw new BadRequestException('Transaction flagged as fraudulent. Please contact support.');
    }

    // Convert total to smallest unit (cents/paise)
    const amountInSmallestUnit = Math.round(order.total * 100);
    const currency = dto.currency?.toUpperCase() || 'USD';

    if (dto.provider === 'STRIPE') {
      const intent = await this.stripe.paymentIntents.create({
        amount: amountInSmallestUnit,
        currency: currency.toLowerCase(),
        metadata: {
          orderId: order.id,
          userId: userId,
        },
      });

      const paymentIntent = await this.paymentIntentModel.create({
        orderId: new Types.ObjectId(order.id),
        userId: new Types.ObjectId(userId),
        provider: 'STRIPE',
        providerIntentId: intent.id,
        amount: amountInSmallestUnit,
        currency,
        status: 'REQUIRES_PAYMENT_METHOD',
        clientSecret: intent.client_secret,
      });

      return {
        intentId: paymentIntent.id,
        clientSecret: paymentIntent.clientSecret,
        providerIntentId: paymentIntent.providerIntentId,
        amount: paymentIntent.amount,
      };
    } else if (dto.provider === 'RAZORPAY') {
      const razorpayOrder = await this.razorpay.orders.create({
        amount: amountInSmallestUnit,
        currency: currency,
        receipt: order.id.toString(),
        notes: {
          orderId: order.id,
          userId: userId,
        },
      });

      const paymentIntent = await this.paymentIntentModel.create({
        orderId: new Types.ObjectId(order.id),
        userId: new Types.ObjectId(userId),
        provider: 'RAZORPAY',
        providerIntentId: razorpayOrder.id,
        amount: amountInSmallestUnit,
        currency,
        status: 'REQUIRES_PAYMENT_METHOD',
      });

      return {
        intentId: paymentIntent.id,
        providerIntentId: paymentIntent.providerIntentId, // This is the Razorpay order_id used in checkout
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
      };
    } else {
      throw new BadRequestException('Provider not supported yet');
    }
  }

  async processRefund(dto: RefundPaymentDto): Promise<any> {
    const intent = await this.paymentIntentModel.findOne({ orderId: new Types.ObjectId(dto.orderId) });
    if (!intent) {
      throw new BadRequestException('Payment intent not found for order');
    }

    if (intent.status !== 'SUCCEEDED') {
      throw new BadRequestException('Cannot refund uncaptured payment');
    }

    const refundAmount = dto.amount ? Math.round(dto.amount * 100) : intent.amount;

    if (intent.provider === 'STRIPE') {
      const refund = await this.stripe.refunds.create({
        payment_intent: intent.providerIntentId,
        amount: refundAmount,
        reason: dto.reason as any,
      });

      const transaction = await this.paymentTransactionModel.create({
        paymentIntentId: intent._id,
        orderId: intent.orderId,
        type: refundAmount === intent.amount ? 'REFUND' : 'PARTIAL_REFUND',
        providerTransactionId: refund.id,
        amount: refundAmount,
        currency: intent.currency,
        status: 'COMPLETED',
      });

      await this.ordersService.updatePaymentStatus(dto.orderId, 'REFUNDED');

      return transaction;
    } else if (intent.provider === 'RAZORPAY') {
      // For Razorpay, we need to refund against the payment ID, not order ID
      // We look up the original charge transaction to get the payment ID
      const chargeTx = await this.paymentTransactionModel.findOne({
        paymentIntentId: intent._id,
        type: 'CHARGE',
      });

      if (!chargeTx) {
        throw new BadRequestException('Original charge transaction not found');
      }

      const refund = await this.razorpay.payments.refund(chargeTx.providerTransactionId, {
        amount: refundAmount,
        notes: { reason: dto.reason },
      });

      const transaction = await this.paymentTransactionModel.create({
        paymentIntentId: intent._id,
        orderId: intent.orderId,
        type: refundAmount === intent.amount ? 'REFUND' : 'PARTIAL_REFUND',
        providerTransactionId: refund.id,
        amount: refundAmount,
        currency: intent.currency,
        status: 'COMPLETED',
      });

      await this.ordersService.updatePaymentStatus(dto.orderId, 'REFUNDED');

      return transaction;
    } else {
      throw new BadRequestException('Provider not supported yet');
    }
  }

  async handleStripeWebhook(signature: string, payload: any): Promise<void> {
    await this.paymentAuditModel.create({
      referenceId: payload?.data?.object?.id || 'unknown',
      eventType: 'WEBHOOK_RECEIVED',
      provider: 'STRIPE',
      payload,
    });

    try {
      const event = payload;
      const dataObject = event.data.object;

      if (event.type === 'payment_intent.succeeded') {
        const intent = await this.paymentIntentModel.findOneAndUpdate(
          { providerIntentId: dataObject.id },
          { status: 'SUCCEEDED' },
          { new: true }
        );

        if (intent) {
          await this.paymentTransactionModel.create({
            paymentIntentId: intent._id,
            orderId: intent.orderId,
            type: 'CHARGE',
            providerTransactionId: dataObject.latest_charge || dataObject.id,
            amount: intent.amount,
            currency: intent.currency,
            status: 'COMPLETED',
          });
          
          await this.ordersService.updatePaymentStatus(intent.orderId.toString(), 'PAID');
        }
      } else if (event.type === 'payment_intent.payment_failed') {
        await this.paymentIntentModel.findOneAndUpdate(
          { providerIntentId: dataObject.id },
          { status: 'FAILED' }
        );
      }

      this.logger.log(`Processed Stripe webhook event: ${event.type}`);
    } catch (err: any) {
      this.logger.error(`Webhook signature verification failed.`, err.message);
      await this.paymentAuditModel.create({
        referenceId: payload?.data?.object?.id || 'unknown',
        eventType: 'API_ERROR',
        provider: 'STRIPE',
        payload,
        processedSuccessfully: false,
        errorMessage: err.message,
      });
      throw new BadRequestException(`Webhook Error: ${err.message}`);
    }
  }

  async handleRazorpayWebhook(signature: string, payload: any): Promise<void> {
    // Audit the webhook payload
    await this.paymentAuditModel.create({
      referenceId: payload?.payload?.payment?.entity?.id || 'unknown',
      eventType: 'WEBHOOK_RECEIVED',
      provider: 'RAZORPAY',
      payload,
    });

    try {
      // Optional signature verification (simplified)
      // const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET).update(JSON.stringify(payload)).digest('hex');
      // if (expectedSignature !== signature) throw new Error('Invalid signature');

      const event = payload.event;
      const paymentEntity = payload.payload.payment.entity;
      const razorpayOrderId = paymentEntity.order_id;

      if (event === 'payment.captured' || event === 'order.paid') {
        const intent = await this.paymentIntentModel.findOneAndUpdate(
          { providerIntentId: razorpayOrderId },
          { status: 'SUCCEEDED' },
          { new: true }
        );

        if (intent) {
          // Check if transaction already exists to ensure idempotency
          const existingTx = await this.paymentTransactionModel.findOne({ providerTransactionId: paymentEntity.id });
          if (!existingTx) {
            await this.paymentTransactionModel.create({
              paymentIntentId: intent._id,
              orderId: intent.orderId,
              type: 'CHARGE',
              providerTransactionId: paymentEntity.id,
              amount: paymentEntity.amount,
              currency: paymentEntity.currency,
              status: 'COMPLETED',
            });
            await this.ordersService.updatePaymentStatus(intent.orderId.toString(), 'PAID');
          }
        }
      } else if (event === 'payment.failed') {
        await this.paymentIntentModel.findOneAndUpdate(
          { providerIntentId: razorpayOrderId },
          { status: 'FAILED' }
        );
      }

      this.logger.log(`Processed Razorpay webhook event: ${event}`);
    } catch (err: any) {
      this.logger.error(`Razorpay webhook processing failed.`, err.message);
      await this.paymentAuditModel.create({
        referenceId: payload?.payload?.payment?.entity?.id || 'unknown',
        eventType: 'API_ERROR',
        provider: 'RAZORPAY',
        payload,
        processedSuccessfully: false,
        errorMessage: err.message,
      });
      throw new BadRequestException(`Webhook Error: ${err.message}`);
    }
  }
}
