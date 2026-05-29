import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Alert,
} from 'react-native';
import { H1, Body, Button, Colors } from '@fooddash/ui';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('OTP', {
        phone: '+1 (555) 029-9123',
        user: {
          id: 'drv-user-201',
          name: 'Robert Driver',
          email: email,
          phone: '+1 555-0299',
          role: 'DRIVER',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        driverProfile: {
          id: 'drv-profile-201',
          userId: 'drv-user-201',
          vehicleInfo: {
            make: 'Toyota',
            model: 'Prius',
            year: 2018,
            licensePlate: '7XYZ89',
          },
          isOnline: false,
          rating: 4.9,
          acceptanceRate: 98,
          weeklyEarnings: 45000, // $450.00
        },
      });
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <H1 style={{ color: Colors.light.primary, fontWeight: 'bold' }}>FoodDash Driver</H1>
          <Body style={{ marginTop: 8, color: Colors.light.onSurfaceVariant }}>
            Deliver food, earn money on your own schedule.
          </Body>
        </View>

        <View style={styles.form}>
          <TextInput
            placeholder="Driver Email"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <TextInput
            placeholder="Password"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
          />

          <Button
            onPress={handleLogin}
            loading={loading}
            variant="primary"
            size="lg"
            style={{ marginTop: 16 }}
          >
            Log In
          </Button>

          <Button
            onPress={() => navigation.navigate('Register')}
            variant="ghost"
            style={{ marginTop: 12 }}
          >
            Apply to Deliver
          </Button>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  keyboardView: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  form: {
    width: '100%',
  },
  input: {
    backgroundColor: Colors.light.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
    color: Colors.light.onSurface,
  },
});
