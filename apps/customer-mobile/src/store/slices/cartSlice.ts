import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { OrderItem } from '@fooddash/types';

interface CartState {
  items: OrderItem[];
  restaurantId: string | null;
  deliveryFee: number;
}

const initialState: CartState = {
  items: [],
  restaurantId: null,
  deliveryFee: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{ item: OrderItem; restaurantId: string; deliveryFee: number }>,
    ) => {
      const { item, restaurantId, deliveryFee } = action.payload;

      // Reset cart items if adding from a different restaurant
      if (state.restaurantId && state.restaurantId !== restaurantId) {
        state.items = [];
      }

      state.restaurantId = restaurantId;
      state.deliveryFee = deliveryFee;

      const existingItemIndex = state.items.findIndex(
        (existing) =>
          existing.menuItemId === item.menuItemId &&
          JSON.stringify(existing.selectedModifiers) === JSON.stringify(item.selectedModifiers),
      );

      if (existingItemIndex > -1) {
        const existing = state.items[existingItemIndex];
        if (existing) {
          existing.quantity += item.quantity;
        }
      } else {
        state.items.push(item);
      }
    },
    removeFromCart: (
      state,
      action: PayloadAction<{ menuItemId: string; selectedModifiers: any[] }>,
    ) => {
      const { menuItemId, selectedModifiers } = action.payload;
      state.items = state.items.filter(
        (existing) =>
          !(
            existing.menuItemId === menuItemId &&
            JSON.stringify(existing.selectedModifiers) === JSON.stringify(selectedModifiers)
          ),
      );
      if (state.items.length === 0) {
        state.restaurantId = null;
        state.deliveryFee = 0;
      }
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ menuItemId: string; selectedModifiers: any[]; quantity: number }>,
    ) => {
      const { menuItemId, selectedModifiers, quantity } = action.payload;
      const index = state.items.findIndex(
        (existing) =>
          existing.menuItemId === menuItemId &&
          JSON.stringify(existing.selectedModifiers) === JSON.stringify(selectedModifiers),
      );
      if (index > -1) {
        const item = state.items[index];
        if (item) {
          item.quantity = quantity;
          if (item.quantity <= 0) {
            state.items.splice(index, 1);
          }
        }
      }
      if (state.items.length === 0) {
        state.restaurantId = null;
        state.deliveryFee = 0;
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.restaurantId = null;
      state.deliveryFee = 0;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
