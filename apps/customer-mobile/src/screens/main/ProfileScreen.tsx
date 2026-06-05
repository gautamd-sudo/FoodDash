import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { H2, H3, Body, Button, Colors } from '@fooddash/ui';
import { useAppSelector, useAppDispatch } from '../../store';
import { logout } from '../../store/slices/authSlice';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>My Account</H2>
      </View>

      <View style={styles.content}>
        {/* User Card */}
        <View
          style={[
            styles.userCard,
            {
              backgroundColor: Colors.light.surfaceContainerLowest,
              borderColor: Colors.light.outlineVariant,
            },
          ]}
        >
          <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
            👤 {user?.name || 'John Doe'}
          </H3>
          <Body style={{ marginTop: 8, color: Colors.light.onSurfaceVariant }}>
            📧 {user?.email || 'john.doe@example.com'}
          </Body>
          <Body style={{ marginTop: 4, color: Colors.light.onSurfaceVariant }}>
            📞 {user?.phone || '+1 555-0199'}
          </Body>
        </View>

        {/* Settings Links */}
        <View style={styles.list}>
          <TouchableOpacity 
            style={[styles.listItem, { borderBottomColor: Colors.light.outlineVariant }]}
            onPress={() => navigation.navigate('SavedAddresses')}
          >
            <Body style={{ color: Colors.light.onSurface }}>Manage Addresses</Body>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.listItem, { borderBottomColor: Colors.light.outlineVariant }]}
            onPress={() => navigation.navigate('Wallet')}
          >
            <Body style={{ color: Colors.light.onSurface }}>My Wallet</Body>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.listItem, { borderBottomColor: Colors.light.outlineVariant }]}
            onPress={() => navigation.navigate('Referral')}
          >
            <Body style={{ color: Colors.light.onSurface }}>Refer & Earn</Body>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.listItem, { borderBottomColor: Colors.light.outlineVariant }]}
            onPress={() => navigation.navigate('NotificationPreferences')}
          >
            <Body style={{ color: Colors.light.onSurface }}>App Preferences</Body>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.listItem, { borderBottomColor: Colors.light.outlineVariant }]}
            onPress={() => navigation.navigate('SupportTickets')}
          >
            <Body style={{ color: Colors.light.onSurface }}>Get Support</Body>
          </TouchableOpacity>
        </View>

        <Button onPress={handleLogout} variant="danger" size="lg" style={{ marginTop: 32 }}>
          Log Out
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  content: {
    padding: 24,
    flex: 1,
  },
  userCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 0.5,
    marginBottom: 24,
  },
  list: {
    width: '100%',
  },
  listItem: {
    paddingVertical: 16,
    borderBottomWidth: 0.5,
  },
});
