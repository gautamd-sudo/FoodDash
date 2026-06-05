export * from './user';
export * from './auth';
export * from './address';
export * from './support';

export type OrderStatus =
  | 'PLACED'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'READY_FOR_PICKUP'
  | 'PICKED_UP'
  | 'ON_THE_WAY'
  | 'DELIVERED'
  | 'CANCELLED';

export interface OrderTimelineEvent {
  status: OrderStatus;
  timestamp: string;
  description: string;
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

export interface CartItem {
  id?: string;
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

export interface Cart {
  id?: string;
  customerId?: string;
  restaurantId: string | null;
  items: CartItem[];
  subtotal: number;
  tax: number;
  serviceFee: number;
  deliveryFee: number;
  discountAmount: number;
  total: number;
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

export type DriverStatus = 
  | 'PENDING'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED'
  | 'SUSPENDED';

export type DriverAvailabilityStatus = 'OFFLINE' | 'ONLINE' | 'BUSY' | 'ON_DELIVERY';

export interface Driver {
  id: string;
  userId: string;
  status: DriverStatus;
  personalDetails: {
    fullName: string;
    dateOfBirth: string;
    phoneNumber: string;
    address: string;
  };
  vehicleInfo: {
    make: string;
    model: string;
    year: number;
    color: string;
    licensePlate: string;
    registrationNumber: string;
  };
  drivingLicense: {
    number: string;
    expiryDate: string;
    frontImageUrl: string;
    backImageUrl: string;
  };
  identityDocuments: {
    type: string;
    number: string;
    frontImageUrl: string;
    backImageUrl: string;
  };
  bankAccountDetails: {
    accountName: string;
    accountNumber: string;
    routingNumber: string;
    bankName: string;
  };
  availability: DriverAvailabilityStatus;
  currentLocation?: {
    lat: number;
    lng: number;
    bearing?: number;
  };
  rating: number;
  acceptanceRate: number;
  weeklyEarnings: number;
  rejectionReason?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
}

export interface RestaurantAnalytics {
  ordersToday: number;
  revenueToday: number;
  averageOrderValue: number;
  topSellingItems: {
    name: string;
    quantity: number;
    revenue: number;
  }[];
}

export interface DeliveryAnalytics {
  averageDeliveryTime: number;
  acceptanceRate: number;
  completionRate: number;
  driverUtilization: number;
  lateDeliveries: number;
  totalDelivered: number;
}
