export type UserRole =
  | 'CUSTOMER'
  | 'DRIVER'
  | 'RESTAURANT_OWNER'
  | 'RESTAURANT_MANAGER'
  | 'RESTAURANT_KITCHEN'
  | 'ADMIN';

export type OrderStatus =
  | 'PENDING'
  | 'ACCEPTED'
  | 'PREPARING'
  | 'READY'
  | 'ASSIGNED'
  | 'ARRIVED_MERCHANT'
  | 'PICKED_UP'
  | 'ARRIVED_CUSTOMER'
  | 'DELIVERED'
  | 'CANCELLED';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface Restaurant {
  id: string;
  name: string;
  imageUrl: string;
  rating: number;
  tags: string[];
  etaMinutes: [number, number];
  deliveryFee: number;
  commissionRate: number;
  address: string;
  isOpen: boolean;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  isAvailable: boolean;
  modifiers?: ModifierGroup[];
}

export interface ModifierGroup {
  id: string;
  name: string;
  isRequired: boolean;
  minSelections: number;
  maxSelections: number;
  options: ModifierOption[];
}

export interface ModifierOption {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  quantity: number;
  basePrice: number;
  selectedModifiers: {
    groupId: string;
    optionId: string;
    name: string;
    price: number;
  }[];
}

export interface Order {
  id: string;
  customerId: string;
  restaurantId: string;
  driverId?: string;
  items: OrderItem[];
  status: OrderStatus;
  subtotal: number;
  deliveryFee: number;
  tipAmount: number;
  discountAmount: number;
  total: number;
  deliveryAddress: string;
  paymentMethod: 'CARD' | 'CASH' | 'APPLE_PAY';
  specialInstructions?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Driver {
  id: string;
  userId: string;
  vehicleInfo: {
    make: string;
    model: string;
    year: number;
    licensePlate: string;
  };
  isOnline: boolean;
  currentLocation?: {
    lat: number;
    lng: number;
    bearing?: number;
  };
  rating: number;
  acceptanceRate: number;
  weeklyEarnings: number;
}
