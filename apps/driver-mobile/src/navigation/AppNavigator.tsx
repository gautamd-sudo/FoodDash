import { useAppSelector, useAppDispatch } from '../store';
import { fetchDriverProfile } from '../store/slices/driverProfileSlice';
import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { RootStackParamList, AuthStackParamList, MainTabParamList } from './types';
import SplashScreen from '../screens/auth/SplashScreen';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import OTPScreen from '../screens/auth/OTPScreen';
import DashboardScreen from '../screens/main/DashboardScreen';
import DeliveryOfferScreen from '../screens/main/DeliveryOfferScreen';
import ActiveDeliveryScreen from '../screens/main/ActiveDeliveryScreen';
import NavigationScreen from '../screens/main/NavigationScreen';
import EarningsScreen from '../screens/main/EarningsScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import VerificationStatusScreen from '../screens/auth/VerificationStatusScreen';
import DriverRegistrationScreen from '../screens/auth/DriverRegistrationScreen';
import RatingsScreen from '../screens/main/RatingsScreen';
import NotificationPreferencesScreen from '../screens/main/NotificationPreferencesScreen';
import { Colors } from '@fooddash/ui';

const Stack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
      <AuthStack.Screen name="Splash" component={SplashScreen} />
      <AuthStack.Screen name="Onboarding" component={OnboardingScreen} />
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
      <AuthStack.Screen name="OTP" component={OTPScreen} />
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
          if (route.name === 'DashboardTab') icon = '🏠';
          else if (route.name === 'EarningsTab') icon = '💰';
          else if (route.name === 'RatingsTab') icon = '⭐';
          else if (route.name === 'ProfileTab') icon = '👤';
          return <Text style={{ fontSize: 20, color }}>{icon}</Text>;
        },
      })}
    >
      <Tab.Screen
        name="DashboardTab"
        component={DashboardScreen}
        options={{ tabBarLabel: 'Dashboard' }}
      />
      <Tab.Screen
        name="EarningsTab"
        component={EarningsScreen}
        options={{ tabBarLabel: 'Earnings' }}
      />
      <Tab.Screen
        name="RatingsTab"
        component={RatingsScreen}
        options={{ tabBarLabel: 'Ratings' }}
      />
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
  const profile = useAppSelector((state) => state.driverProfile.profile);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (isAuthenticated && !profile) {
      dispatch(fetchDriverProfile());
    }
  }, [isAuthenticated, profile, dispatch]);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        !profile ? (
          <Stack.Screen name="DriverRegistration" component={DriverRegistrationScreen} />
        ) : profile.status !== 'APPROVED' ? (
          <Stack.Screen name="VerificationStatus" component={VerificationStatusScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen name="DeliveryOffer" component={DeliveryOfferScreen} />
            <Stack.Screen name="ActiveDelivery" component={ActiveDeliveryScreen} />
            <Stack.Screen name="MapNavigation" component={NavigationScreen} />
            <Stack.Screen name="NotificationPreferences" component={NotificationPreferencesScreen} options={{ headerShown: true, title: 'Preferences' }} />
          </>
        )
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
}
