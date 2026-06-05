import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, Request, Inject } from '@nestjs/common';
import { CartsService } from './carts.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('carts')
@UseGuards(JwtAuthGuard)
export class CartsController {
  constructor(@Inject(CartsService) private readonly cartsService: CartsService) {}

  @Get()
  getCart(@Request() req: any) {
    return this.cartsService.getCart(req.user.id);
  }

  @Post('items')
  addItem(@Request() req: any, @Body() dto: AddToCartDto) {
    return this.cartsService.addItem(req.user.id, dto);
  }

  @Patch('items/:itemId')
  updateItem(@Request() req: any, @Param('itemId') itemId: string, @Body() dto: UpdateCartItemDto) {
    return this.cartsService.updateItem(req.user.id, itemId, dto);
  }

  @Delete('items/:itemId')
  removeItem(@Request() req: any, @Param('itemId') itemId: string) {
    return this.cartsService.removeItem(req.user.id, itemId);
  }

  @Delete()
  clearCart(@Request() req: any) {
    return this.cartsService.clearCart(req.user.id);
  }
}
