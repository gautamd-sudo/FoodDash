import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  SearchTab: undefined;
  CartTab: undefined;
  OrdersTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  RestaurantDetail: { restaurantId: string };
  OrderTracking: { orderId: string };
  OrderDetails: { orderId: string };
  SavedAddresses: undefined;
  AddEditAddress: { addressId?: string };
  Checkout: undefined;
  PaymentStatus: { orderId: string; status: 'success' | 'failed' | 'pending' };
  NotificationCenter: undefined;
  Referral: undefined;
  RateOrder: { orderId: string };
  NotificationPreferences: undefined;
  Wallet: undefined;
  SupportTickets: undefined;
  TicketChat: { ticketId: string };
  CreateTicket: undefined;
};
