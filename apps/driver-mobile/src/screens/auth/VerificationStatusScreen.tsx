import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Typography, Colors } from '@fooddash/ui';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchDriverProfile } from '../../store/slices/driverProfileSlice';
import { logoutUser } from '../../store/slices/authSlice';

export default function VerificationStatusScreen() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.driverProfile.profile);
  const loading = useAppSelector((state) => state.driverProfile.isLoading);

  const handleRefresh = () => {
    dispatch(fetchDriverProfile());
  };

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  const renderStatusMessage = () => {
    switch (profile?.status) {
      case 'PENDING':
      case 'UNDER_REVIEW':
        return {
          title: 'Application Under Review',
          message: 'Your driver application has been received and is currently being reviewed by our team. This usually takes 1-2 business days.',
          icon: '⏳',
          color: Colors.light.primary
        };
      case 'REJECTED':
        return {
          title: 'Application Rejected',
          message: `Unfortunately, your application was not approved. Reason: ${profile?.rejectionReason || 'Not specified'}. Please contact support for more details.`,
          icon: '❌',
          color: Colors.light.error
        };
      case 'SUSPENDED':
        return {
          title: 'Account Suspended',
          message: 'Your driver account has been temporarily suspended. Please contact support immediately.',
          icon: '🚫',
          color: Colors.light.error
        };
      default:
        return {
          title: 'Status Unknown',
          message: 'We could not determine your account status. Please refresh or contact support.',
          icon: '❓',
          color: Colors.light.onSurfaceVariant
        };
    }
  };

  const statusInfo = renderStatusMessage();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={{ fontSize: 64, marginBottom: 24, textAlign: 'center' }}>
          {statusInfo.icon}
        </Text>
        <Typography variant="h2" style={{ textAlign: 'center', marginBottom: 16, color: statusInfo.color }}>
          {statusInfo.title}
        </Typography>
        <Typography variant="body1" style={{ textAlign: 'center', color: Colors.light.onSurfaceVariant, marginBottom: 40, lineHeight: 24 }}>
          {statusInfo.message}
        </Typography>

        <Button 
          title="Refresh Status" 
          onPress={handleRefresh} 
          loading={loading}
          style={{ marginBottom: 16 }}
        />
        <Button 
          title="Logout" 
          onPress={handleLogout} 
          variant="outline"
        />
      </ScrollView>
    </View>
  );
}

// Temporary Text import for emoji
import { Text } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
});
