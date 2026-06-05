import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useAppSelector } from '../store';
import { RootStackParamList, AuthStackParamList, MainTabParamList } from './types';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/main/HomeScreen';
import SearchScreen from '../screens/main/SearchScreen';
import CartScreen from '../screens/main/CartScreen';
import OrdersScreen from '../screens/main/OrdersScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import RestaurantDetailScreen from '../screens/main/RestaurantDetailScreen';
import OrderTrackingScreen from '../screens/main/OrderTrackingScreen';
import OrderDetailsScreen from '../screens/main/OrderDetailsScreen';
import SavedAddressesScreen from '../screens/profile/SavedAddressesScreen';
import AddEditAddressScreen from '../screens/profile/AddEditAddressScreen';
import CheckoutScreen from '../screens/main/CheckoutScreen';
import PaymentStatusScreen from '../screens/main/PaymentStatusScreen';
import NotificationCenterScreen from '../screens/main/NotificationCenterScreen';
import ReferralScreen from '../screens/profile/ReferralScreen';
import RateOrderScreen from '../screens/main/RateOrderScreen';
import NotificationPreferencesScreen from '../screens/profile/NotificationPreferencesScreen';
import WalletScreen from '../screens/profile/WalletScreen';
import SupportTicketsScreen from '../screens/main/SupportTicketsScreen';
import TicketChatScreen from '../screens/main/TicketChatScreen';
import CreateTicketScreen from '../screens/main/CreateTicketScreen';
import { Colors } from '@fooddash/ui';

const Stack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.light.primary,
        tabBarInactiveTintColor: Colors.light.onSurfaceVariant,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          backgroundColor: Colors.light.surfaceContainerLowest,
          borderTopColor: Colors.light.outlineVariant,
        },
        tabBarIcon: ({ color }) => {
          let icon = '';
          if (route.name === 'HomeTab') icon = '🏠';
          else if (route.name === 'SearchTab') icon = '🔍';
          else if (route.name === 'CartTab') icon = '🛒';
          else if (route.name === 'OrdersTab') icon = '📋';
          else if (route.name === 'ProfileTab') icon = '👤';
          return <Text style={{ fontSize: 20, color }}>{icon}</Text>;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="SearchTab" component={SearchScreen} options={{ tabBarLabel: 'Search' }} />
      <Tab.Screen name="CartTab" component={CartScreen} options={{ tabBarLabel: 'Cart' }} />
      <Tab.Screen name="OrdersTab" component={OrdersScreen} options={{ tabBarLabel: 'Orders' }} />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="Main" component={TabNavigator} />
          <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
          <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
          <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} options={{ headerShown: true, title: 'Order Details' }} />
          <Stack.Screen name="SavedAddresses" component={SavedAddressesScreen} options={{ headerShown: true, title: 'Saved Addresses' }} />
          <Stack.Screen name="AddEditAddress" component={AddEditAddressScreen} options={{ headerShown: true, title: 'Address' }} />
          <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ headerShown: true, title: 'Checkout' }} />
          <Stack.Screen name="PaymentStatus" component={PaymentStatusScreen} options={{ headerShown: false }} />
          <Stack.Screen name="NotificationCenter" component={NotificationCenterScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Referral" component={ReferralScreen} options={{ headerShown: true, title: 'Refer & Earn' }} />
          <Stack.Screen name="RateOrder" component={RateOrderScreen} options={{ headerShown: true, title: 'Rate Order' }} />
          <Stack.Screen name="NotificationPreferences" component={NotificationPreferencesScreen} options={{ headerShown: true, title: 'Preferences' }} />
          <Stack.Screen name="Wallet" component={WalletScreen} options={{ headerShown: false }} />
          <Stack.Screen name="SupportTickets" component={SupportTicketsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="TicketChat" component={TicketChatScreen} options={{ headerShown: false }} />
          <Stack.Screen name="CreateTicket" component={CreateTicketScreen} options={{ headerShown: false }} />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
}
