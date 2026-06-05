import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { H2, H3, Body, Button, Colors } from '@fooddash/ui';
import { useAppSelector, useAppDispatch } from '../../store';
import { logout } from '../../store/slices/authSlice';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen() {
  const driverProfile = useAppSelector((state) => state.auth.driverProfile);
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const navigation = useNavigation();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Profile</H2>
      </View>

      <View style={styles.content}>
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
            👤 {user?.name || 'Robert Driver'}
          </H3>
          <Body style={{ marginTop: 8, color: Colors.light.onSurfaceVariant }}>
            ⭐ Rating: {driverProfile?.rating.toFixed(1) || '4.9'}
          </Body>
          <Body style={{ marginTop: 4, color: Colors.light.onSurfaceVariant }}>
            📊 Acceptance Rate: {driverProfile?.acceptanceRate || '98'}%
          </Body>
        </View>

        <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginBottom: 12 }}>
          Vehicle Information
        </H3>
        <View
          style={[
            styles.userCard,
            {
              backgroundColor: Colors.light.surfaceContainerLowest,
              borderColor: Colors.light.outlineVariant,
            },
          ]}
        >
          <Body style={{ color: Colors.light.onSurface }}>
            Vehicle: {driverProfile?.vehicleInfo.make || 'Toyota'}{' '}
            {driverProfile?.vehicleInfo.model || 'Prius'}
          </Body>
          <Body style={{ marginTop: 8, color: Colors.light.onSurfaceVariant }}>
            License Plate: {driverProfile?.vehicleInfo.licensePlate || '7XYZ89'}
          </Body>
        </View>

        <Button 
          variant="outline" 
          style={{ marginBottom: 16 }}
          onPress={() => (navigation as any).navigate('NotificationPreferences')}
        >
          Notification Preferences
        </Button>

        <Button onPress={handleLogout} variant="danger" size="lg" style={{ marginTop: 'auto' }}>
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
});
