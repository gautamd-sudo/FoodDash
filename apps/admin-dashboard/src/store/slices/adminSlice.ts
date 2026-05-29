import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'CUSTOMER' | 'DRIVER';
  status: 'ACTIVE' | 'SUSPENDED';
  ltv: number;
  supportTickets: number;
}

export interface Restaurant {
  id: string;
  name: string;
  status: 'APPROVED' | 'PENDING' | 'REJECTED';
  commissionRate: number;
  address: string;
}

export interface AdminState {
  users: User[];
  restaurants: Restaurant[];
  systemHealth: {
    services: 'HEALTHY' | 'DEGRADED' | 'DOWN';
    database: 'HEALTHY' | 'DEGRADED' | 'DOWN';
  };
  globalMetrics: {
    revenue: number;
    activeUsers: number;
  };
}

const initialState: AdminState = {
  users: [
    {
      id: 'USR-1',
      name: 'Alice Smith',
      email: 'alice@example.com',
      role: 'CUSTOMER',
      status: 'ACTIVE',
      ltv: 125000,
      supportTickets: 0,
    },
    {
      id: 'USR-2',
      name: 'Bob Jones',
      email: 'bob@example.com',
      role: 'DRIVER',
      status: 'ACTIVE',
      ltv: 34000,
      supportTickets: 1,
    },
    {
      id: 'USR-3',
      name: 'Carol White',
      email: 'carol@example.com',
      role: 'CUSTOMER',
      status: 'SUSPENDED',
      ltv: 500,
      supportTickets: 4,
    },
  ],
  restaurants: [
    {
      id: 'REST-1',
      name: 'Burger King',
      status: 'APPROVED',
      commissionRate: 15,
      address: '123 Main St',
    },
    {
      id: 'REST-2',
      name: 'Sushi Spot',
      status: 'PENDING',
      commissionRate: 18,
      address: '456 Ocean Ave',
    },
  ],
  systemHealth: {
    services: 'HEALTHY',
    database: 'HEALTHY',
  },
  globalMetrics: {
    revenue: 84259200,
    activeUsers: 24500,
  },
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    updateUserStatus(state, action: PayloadAction<{ id: string; status: 'ACTIVE' | 'SUSPENDED' }>) {
      const user = state.users.find((u) => u.id === action.payload.id);
      if (user) {
        user.status = action.payload.status;
      }
    },
    updateRestaurantStatus(
      state,
      action: PayloadAction<{ id: string; status: 'APPROVED' | 'REJECTED' }>,
    ) {
      const rest = state.restaurants.find((r) => r.id === action.payload.id);
      if (rest) {
        rest.status = action.payload.status;
      }
    },
    updateRestaurantCommission(state, action: PayloadAction<{ id: string; rate: number }>) {
      const rest = state.restaurants.find((r) => r.id === action.payload.id);
      if (rest) {
        rest.commissionRate = action.payload.rate;
      }
    },
  },
});

export const { updateUserStatus, updateRestaurantStatus, updateRestaurantCommission } =
  adminSlice.actions;
export default adminSlice.reducer;
