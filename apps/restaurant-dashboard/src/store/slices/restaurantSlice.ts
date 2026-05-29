import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  isAvailable: boolean;
}

export interface KitchenTicket {
  id: string;
  tableNumber?: string;
  customerName?: string;
  items: Array<{ name: string; quantity: number; notes?: string }>;
  status: 'INCOMING' | 'PREPARING' | 'READY';
  createdAt: string;
  elapsedSeconds: number;
}

export interface Order {
  id: string;
  customerName: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  status: 'RECEIVED' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED';
  subtotal: number;
  tax: number;
  total: number;
  etaMinutes?: number;
  createdAt: string;
}

interface RestaurantState {
  activeOrders: Order[];
  kitchenTickets: KitchenTicket[];
  menuItems: MenuItem[];
  branchName: string;
  branchStatus: 'ONLINE' | 'OFFLINE';
}

const initialMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Wagyu Burger',
    price: 1250,
    description: 'Gourmet Wagyu beef patty, cheddar, lettuce, artisan brioche bun',
    category: 'Burgers',
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Truffle Parmesan Fries',
    price: 550,
    description: 'Double cooked fries with truffle oil and fresh parmesan',
    category: 'Sides',
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Spicy Buffalo Wings',
    price: 900,
    description: 'Crispy wings tossed in house buffalo sauce with celery',
    category: 'Sides',
    isAvailable: true,
  },
  {
    id: '4',
    name: 'Craft IPA Beer',
    price: 650,
    description: 'Locally brewed India Pale Ale with floral notes',
    category: 'Beverages',
    isAvailable: true,
  },
  {
    id: '5',
    name: 'Chocolate Lava Cake',
    price: 700,
    description: 'Molten chocolate cake served with vanilla gelato',
    category: 'Desserts',
    isAvailable: false,
  },
];

const initialOrders: Order[] = [
  {
    id: 'FD-1082',
    customerName: 'Alice Miller',
    items: [
      { name: 'Classic Wagyu Burger', quantity: 1, price: 1250 },
      { name: 'Truffle Parmesan Fries', quantity: 1, price: 550 },
    ],
    status: 'RECEIVED',
    subtotal: 1800,
    tax: 180,
    total: 1980,
    createdAt: new Date(Date.now() - 3 * 60000).toISOString(),
  },
  {
    id: 'FD-1081',
    customerName: 'Thomas Shelby',
    items: [
      { name: 'Spicy Buffalo Wings', quantity: 2, price: 900 },
      { name: 'Craft IPA Beer', quantity: 3, price: 650 },
    ],
    status: 'PREPARING',
    subtotal: 3750,
    tax: 375,
    total: 4125,
    etaMinutes: 15,
    createdAt: new Date(Date.now() - 12 * 60000).toISOString(),
  },
  {
    id: 'FD-1080',
    customerName: 'Bruce Wayne',
    items: [
      { name: 'Classic Wagyu Burger', quantity: 3, price: 1250 },
      { name: 'Truffle Parmesan Fries', quantity: 3, price: 550 },
      { name: 'Craft IPA Beer', quantity: 4, price: 650 },
    ],
    status: 'READY',
    subtotal: 8000,
    tax: 800,
    total: 8800,
    createdAt: new Date(Date.now() - 25 * 60000).toISOString(),
  },
];

const initialKitchenTickets: KitchenTicket[] = [
  {
    id: 'T-101',
    tableNumber: 'Table 4',
    customerName: 'Alice Miller',
    items: [
      { name: 'Classic Wagyu Burger', quantity: 1, notes: 'Medium Rare, no onions' },
      { name: 'Truffle Parmesan Fries', quantity: 1 },
    ],
    status: 'INCOMING',
    createdAt: new Date(Date.now() - 3 * 60000).toISOString(),
    elapsedSeconds: 180,
  },
  {
    id: 'T-102',
    tableNumber: 'Deliver-App-FD-1081',
    customerName: 'Thomas Shelby',
    items: [{ name: 'Spicy Buffalo Wings', quantity: 2, notes: 'Extra spicy, ranch on side' }],
    status: 'PREPARING',
    createdAt: new Date(Date.now() - 12 * 60000).toISOString(),
    elapsedSeconds: 720,
  },
];

const initialState: RestaurantState = {
  activeOrders: initialOrders,
  kitchenTickets: initialKitchenTickets,
  menuItems: initialMenuItems,
  branchName: 'Burger Craft (Downtown)',
  branchStatus: 'ONLINE',
};

const restaurantSlice = createSlice({
  name: 'restaurant',
  initialState,
  reducers: {
    toggleBranchStatus: (state) => {
      state.branchStatus = state.branchStatus === 'ONLINE' ? 'OFFLINE' : 'ONLINE';
    },
    updateOrderStatus: (
      state,
      action: PayloadAction<{ id: string; status: Order['status']; etaMinutes?: number }>,
    ) => {
      const order = state.activeOrders.find((o) => o.id === action.payload.id);
      if (order) {
        order.status = action.payload.status;
        if (action.payload.etaMinutes !== undefined) {
          order.etaMinutes = action.payload.etaMinutes;
        }
      }
    },
    toggleMenuItemAvailability: (state, action: PayloadAction<string>) => {
      const item = state.menuItems.find((i) => i.id === action.payload);
      if (item) {
        item.isAvailable = !item.isAvailable;
      }
    },
    updateMenuItemPrice: (state, action: PayloadAction<{ id: string; price: number }>) => {
      const item = state.menuItems.find((i) => i.id === action.payload.id);
      if (item) {
        item.price = action.payload.price;
      }
    },
    moveKitchenTicket: (
      state,
      action: PayloadAction<{ id: string; status: KitchenTicket['status'] }>,
    ) => {
      const ticket = state.kitchenTickets.find((t) => t.id === action.payload.id);
      if (ticket) {
        ticket.status = action.payload.status;
      }
    },
    addKitchenTicket: (state, action: PayloadAction<KitchenTicket>) => {
      state.kitchenTickets.push(action.payload);
    },
  },
});

export const {
  toggleBranchStatus,
  updateOrderStatus,
  toggleMenuItemAvailability,
  updateMenuItemPrice,
  moveKitchenTicket,
  addKitchenTicket,
} = restaurantSlice.actions;

export default restaurantSlice.reducer;
