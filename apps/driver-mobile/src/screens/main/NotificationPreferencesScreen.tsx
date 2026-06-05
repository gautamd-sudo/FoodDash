import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, Switch, ScrollView, Alert } from 'react-native';
import { H2, H3, Body, Colors, Button } from '@fooddash/ui';
import { useGetProfileQuery, useUpdateProfileMutation } from '../../store/api/usersApi';

export default function NotificationPreferencesScreen({ navigation }: any) {
  const { data: user, isLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();

  const [preferences, setPreferences] = useState({
    push: user?.notificationPreferences?.push ?? true,
    email: user?.notificationPreferences?.email ?? true,
    sms: user?.notificationPreferences?.sms ?? false,
    orderUpdates: user?.notificationPreferences?.orderUpdates ?? true,
    promotions: user?.notificationPreferences?.promotions ?? true,
  });

  const toggleSwitch = (key: keyof typeof preferences) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    try {
      await updateProfile({ notificationPreferences: preferences }).unwrap();
      Alert.alert('Success', 'Preferences updated successfully');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to update preferences');
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <Body style={{ padding: 24 }}>Loading...</Body>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <H3 style={styles.sectionTitle}>Notification Channels</H3>
          <View style={styles.row}>
            <Body>Push Notifications</Body>
            <Switch
              value={preferences.push}
              onValueChange={() => toggleSwitch('push')}
              trackColor={{ false: Colors.light.surfaceContainerHighest, true: Colors.light.primary }}
            />
          </View>
          <View style={styles.row}>
            <Body>Email</Body>
            <Switch
              value={preferences.email}
              onValueChange={() => toggleSwitch('email')}
              trackColor={{ false: Colors.light.surfaceContainerHighest, true: Colors.light.primary }}
            />
          </View>
          <View style={styles.row}>
            <Body>SMS Alerts</Body>
            <Switch
              value={preferences.sms}
              onValueChange={() => toggleSwitch('sms')}
              trackColor={{ false: Colors.light.surfaceContainerHighest, true: Colors.light.primary }}
            />
          </View>
        </View>

        <View style={styles.section}>
          <H3 style={styles.sectionTitle}>Notification Types</H3>
          <View style={styles.row}>
            <Body>Delivery Requests (Orders)</Body>
            <Switch
              value={preferences.orderUpdates}
              onValueChange={() => toggleSwitch('orderUpdates')}
              trackColor={{ false: Colors.light.surfaceContainerHighest, true: Colors.light.primary }}
            />
          </View>
          <View style={styles.row}>
            <Body>Promotions & Earnings</Body>
            <Switch
              value={preferences.promotions}
              onValueChange={() => toggleSwitch('promotions')}
              trackColor={{ false: Colors.light.surfaceContainerHighest, true: Colors.light.primary }}
            />
          </View>
        </View>

        <Button
          variant="primary"
          title="Save Preferences"
          onPress={handleSave}
          loading={isUpdating}
        >
          Save Preferences
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    padding: 24,
  },
  section: {
    marginBottom: 32,
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.light.outlineVariant,
  },
});
