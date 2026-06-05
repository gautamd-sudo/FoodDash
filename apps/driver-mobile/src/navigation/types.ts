import { NavigatorScreenParams } from '@react-navigation/native';
import { Order } from '@fooddash/types';

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  OTP: {
    phone: string;
    user?: any;
    driverProfile?: any;
  };
};

export type MainTabParamList = {
  DashboardTab: undefined;
  EarningsTab: undefined;
  RatingsTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  DriverRegistration: undefined;
  VerificationStatus: undefined;
  DeliveryOffer: { order: Order };
  ActiveDelivery: undefined;
  MapNavigation: undefined;
  NotificationPreferences: undefined;
};
