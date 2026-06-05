import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { PaymentsService } from './payments.service';
import { PaymentIntentDocument } from './schemas/payment-intent.schema';
import { PaymentTransactionDocument } from './schemas/payment-transaction.schema';
import { PaymentAuditDocument } from './schemas/payment-audit.schema';
import { OrdersService } from '../orders/orders.service';
import { BadRequestException } from '@nestjs/common';

describe('PaymentsService', () => {
  let service: PaymentsService;
  let mockOrdersService: any;
  let mockIntentModel: any;
  let mockTransactionModel: any;
  let mockAuditModel: any;

  beforeEach(async () => {
    mockOrdersService = {
      findById: jest.fn(),
      updatePaymentStatus: jest.fn(),
    };

    mockIntentModel = {
      create: jest.fn(),
      findOne: jest.fn(),
      findOneAndUpdate: jest.fn(),
    };

    mockTransactionModel = {
      create: jest.fn(),
    };

    mockAuditModel = {
      create: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PaymentsService,
        { provide: getModelToken(PaymentIntentDocument.name), useValue: mockIntentModel },
        { provide: getModelToken(PaymentTransactionDocument.name), useValue: mockTransactionModel },
        { provide: getModelToken(PaymentAuditDocument.name), useValue: mockAuditModel },
        { provide: OrdersService, useValue: mockOrdersService },
      ],
    }).compile();

    service = module.get<PaymentsService>(PaymentsService);
    // Mock stripe and razorpay internally to avoid real API calls
    (service as any).stripe = {
      paymentIntents: {
        create: jest.fn().mockResolvedValue({ id: 'pi_test123', client_secret: 'secret_test123' }),
      },
      refunds: {
        create: jest.fn().mockResolvedValue({ id: 're_test123' }),
      },
    };
    (service as any).razorpay = {
      orders: {
        create: jest.fn().mockResolvedValue({ id: 'order_test123' }),
      },
      payments: {
        refund: jest.fn().mockResolvedValue({ id: 're_test123' }),
      },
    };
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createPaymentIntent', () => {
    it('should throw if order not found', async () => {
      mockOrdersService.findById.mockResolvedValue(null);
      await expect(service.createPaymentIntent('user1', { orderId: 'order1', provider: 'STRIPE' })).rejects.toThrow('Order not found');
    });

    it('should create payment intent successfully for Stripe', async () => {
      const mockOrder = { id: 'order1', userId: 'user1', total: 10.50, paymentStatus: 'PENDING' };
      mockOrdersService.findById.mockResolvedValue(mockOrder);
      
      mockIntentModel.create.mockResolvedValue({
        id: 'intent_db_id',
        clientSecret: 'secret_test123',
        providerIntentId: 'pi_test123',
        amount: 1050,
      });

      const res = await service.createPaymentIntent('user1', { orderId: 'order1', provider: 'STRIPE' });

      expect(res.clientSecret).toEqual('secret_test123');
      expect((service as any).stripe.paymentIntents.create).toHaveBeenCalledWith({
        amount: 1050,
        currency: 'usd',
        metadata: { orderId: 'order1', userId: 'user1' },
      });
      expect(mockIntentModel.create).toHaveBeenCalled();
    });
  });

  describe('processRefund', () => {
    it('should throw if intent not found', async () => {
      mockIntentModel.findOne.mockResolvedValue(null);
      await expect(service.processRefund({ orderId: 'order1' })).rejects.toThrow('Payment intent not found for order');
    });

    it('should process full refund', async () => {
      const mockIntent = {
        _id: 'intent1',
        orderId: 'order1',
        amount: 1000,
        currency: 'usd',
        status: 'SUCCEEDED',
        provider: 'STRIPE',
        providerIntentId: 'pi_test123',
      };
      mockIntentModel.findOne.mockResolvedValue(mockIntent);
      mockTransactionModel.create.mockResolvedValue({ status: 'COMPLETED' });

      const res = await service.processRefund({ orderId: 'order1' });
      
      expect(res.status).toEqual('COMPLETED');
      expect((service as any).stripe.refunds.create).toHaveBeenCalledWith({
        payment_intent: 'pi_test123',
        amount: 1000,
        reason: undefined,
      });
      expect(mockOrdersService.updatePaymentStatus).toHaveBeenCalledWith('order1', 'REFUNDED');
    });
  });

  describe('handleStripeWebhook', () => {
    it('should handle payment_intent.succeeded', async () => {
      const mockEvent = {
        type: 'payment_intent.succeeded',
        data: { object: { id: 'pi_test123', latest_charge: 'ch_test123' } },
      };
      
      mockIntentModel.findOneAndUpdate.mockResolvedValue({
        _id: 'intent1',
        orderId: 'order1',
        amount: 1000,
        currency: 'usd',
      });

      await service.handleStripeWebhook('sig', mockEvent);

      expect(mockAuditModel.create).toHaveBeenCalled();
      expect(mockIntentModel.findOneAndUpdate).toHaveBeenCalledWith(
        { providerIntentId: 'pi_test123' },
        { status: 'SUCCEEDED' },
        { new: true }
      );
      expect(mockTransactionModel.create).toHaveBeenCalled();
      expect(mockOrdersService.updatePaymentStatus).toHaveBeenCalledWith('order1', 'PAID');
    });
  });

  describe('Razorpay Integration', () => {
    it('should create payment intent for Razorpay', async () => {
      const mockOrder = { id: 'order1', userId: 'user1', total: 10.50, paymentStatus: 'PENDING' };
      mockOrdersService.findById.mockResolvedValue(mockOrder);
      
      mockIntentModel.create.mockResolvedValue({
        id: 'intent_db_id',
        providerIntentId: 'order_test123',
        amount: 1050,
        currency: 'USD'
      });

      const res = await service.createPaymentIntent('user1', { orderId: 'order1', provider: 'RAZORPAY' });

      expect(res.providerIntentId).toEqual('order_test123');
      expect((service as any).razorpay.orders.create).toHaveBeenCalledWith({
        amount: 1050,
        currency: 'USD',
        receipt: 'order1',
        notes: { orderId: 'order1', userId: 'user1' },
      });
    });

    it('should handle order.paid webhook for Razorpay', async () => {
      const mockEvent = {
        event: 'order.paid',
        payload: { payment: { entity: { id: 'pay_test123', order_id: 'order_test123', amount: 1050, currency: 'USD' } } },
      };
      
      mockIntentModel.findOneAndUpdate.mockResolvedValue({
        _id: 'intent1',
        orderId: 'order1',
        amount: 1050,
        currency: 'USD',
      });
      mockTransactionModel.findOne.mockResolvedValue(null);

      await service.handleRazorpayWebhook('sig', mockEvent);

      expect(mockAuditModel.create).toHaveBeenCalled();
      expect(mockIntentModel.findOneAndUpdate).toHaveBeenCalledWith(
        { providerIntentId: 'order_test123' },
        { status: 'SUCCEEDED' },
        { new: true }
      );
      expect(mockTransactionModel.create).toHaveBeenCalled();
      expect(mockOrdersService.updatePaymentStatus).toHaveBeenCalledWith('order1', 'PAID');
    });
  });
});
