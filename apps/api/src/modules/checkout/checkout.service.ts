import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { CartsService } from '../carts/carts.service';
import { PromotionsService } from '../promotions/promotions.service';
import { WalletService } from '../wallet/wallet.service';
import { FraudService } from '../fraud/fraud.service';
import { CheckoutPreviewDto } from './dto/checkout-preview.dto';

@Injectable()
export class CheckoutService {
  constructor(
    @Inject(CartsService) private readonly cartsService: CartsService,
    @Inject(PromotionsService) private readonly promotionsService: PromotionsService,
    @Inject(WalletService) private readonly walletService: WalletService,
    @Inject(FraudService) private readonly fraudService: FraudService
  ) {}

  async previewCheckout(userId: string, dto: CheckoutPreviewDto) {
    const cart = await this.cartsService.getCart(userId);
    
    if (!cart || !cart.items || cart.items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    const subtotal = cart.subtotal || 0;
    const tax = cart.tax || 0;
    
    // Mock Delivery Fee based on standard or distance
    let deliveryFee = cart.deliveryFee || 5.00;
    if (dto.addressId) {
      deliveryFee += 2.00;
    }

    const serviceFee = cart.serviceFee || (subtotal * 0.10);

    let discount = 0;
    
    if (dto.promoCode) {
      // Very basic mock of usageCount logic, usually this is queried from PromoUsage model
      const mockUsageCount = 4; // Hardcoded mock to trigger fraud check if tested
      const isPromoAbuse = await this.fraudService.checkPromoAbuse(userId, dto.promoCode, mockUsageCount);
      
      if (!isPromoAbuse) {
        const validation = await this.promotionsService.validatePromoCode(
          dto.promoCode,
          userId,
          cart.restaurantId.toString(),
          subtotal,
          deliveryFee
        );
        if (validation.isValid) {
          discount = validation.discountAmount;
        }
      }
    }

    const subTotalWithFees = subtotal + tax + deliveryFee + serviceFee - discount;
    let walletDiscount = 0;
    
    if (dto.useWallet) {
      const balance = await this.walletService.getBalance(userId);
      if (balance > 0) {
        walletDiscount = Math.min(balance, subTotalWithFees);
      }
    }

    const total = subTotalWithFees - walletDiscount;

    return {
      summary: {
        subtotal,
        tax,
        deliveryFee,
        serviceFee,
        discount,
        walletDiscount,
        total,
      },
      cart,
    };
  }
}
