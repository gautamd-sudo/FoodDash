import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order } from '@fooddash/types';

interface OrdersState {
  activeOrder: Order | null;
  pastDeliveries: Order[];
}

const initialState: OrdersState = {
  activeOrder: null,
  pastDeliveries: [],
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    acceptOrder: (state, action: PayloadAction<Order>) => {
      state.activeOrder = action.payload;
    },
    updateOrderStatus: (state, action: PayloadAction<Order['status']>) => {
      if (state.activeOrder) {
        state.activeOrder.status = action.payload;
        state.activeOrder.updatedAt = new Date().toISOString();
      }
    },
    completeOrder: (state) => {
      if (state.activeOrder) {
        const completed = {
          ...state.activeOrder,
          status: 'DELIVERED' as const,
          updatedAt: new Date().toISOString(),
        };
        state.pastDeliveries.unshift(completed);
        state.activeOrder = null;
      }
    },
    cancelActiveOrder: (state) => {
      state.activeOrder = null;
    },
  },
});

export const { acceptOrder, updateOrderStatus, completeOrder, cancelActiveOrder } =
  ordersSlice.actions;
export default ordersSlice.reducer;
