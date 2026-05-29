import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import { H1, Body, Button, Colors } from '@fooddash/ui';

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleMake, setVehicleMake] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    if (!name || !email || !phone || !vehicleMake || !vehicleModel || !licensePlate || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('OTP', {
        phone: phone,
        user: {
          id: 'drv-user-201',
          name: name,
          email: email,
          phone: phone,
          role: 'DRIVER',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        driverProfile: {
          id: 'drv-profile-201',
          userId: 'drv-user-201',
          vehicleInfo: {
            make: vehicleMake,
            model: vehicleModel,
            year: 2020,
            licensePlate: licensePlate,
          },
          isOnline: false,
          rating: 5.0,
          acceptanceRate: 100,
          weeklyEarnings: 0,
        },
      });
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <H1 style={{ color: Colors.light.primary, fontWeight: 'bold' }}>Apply to Deliver</H1>
            <Body style={{ marginTop: 8, color: Colors.light.onSurfaceVariant }}>
              Join the team and start earning on your own terms.
            </Body>
          </View>

          <View style={styles.form}>
            <TextInput
              placeholder="Full Name"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
            <TextInput
              placeholder="Email Address"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <TextInput
              placeholder="Phone Number"
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />

            <H1
              style={{
                fontSize: 18,
                marginTop: 8,
                marginBottom: 12,
                fontWeight: 'bold',
                color: Colors.light.onSurface,
              }}
            >
              Vehicle Details
            </H1>
            <TextInput
              placeholder="Vehicle Make (e.g. Toyota)"
              style={styles.input}
              value={vehicleMake}
              onChangeText={setVehicleMake}
            />
            <TextInput
              placeholder="Vehicle Model (e.g. Prius)"
              style={styles.input}
              value={vehicleModel}
              onChangeText={setVehicleModel}
            />
            <TextInput
              placeholder="License Plate Number"
              style={styles.input}
              value={licensePlate}
              onChangeText={setLicensePlate}
              autoCapitalize="characters"
            />

            <H1
              style={{
                fontSize: 18,
                marginTop: 8,
                marginBottom: 12,
                fontWeight: 'bold',
                color: Colors.light.onSurface,
              }}
            >
              Security
            </H1>
            <TextInput
              placeholder="Password"
              secureTextEntry
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
            />

            <Button
              onPress={handleRegister}
              loading={loading}
              variant="primary"
              size="lg"
              style={{ marginTop: 16 }}
            >
              Submit Application
            </Button>

            <Button
              onPress={() => navigation.navigate('Login')}
              variant="ghost"
              style={{ marginTop: 12 }}
            >
              Already registered? Log In
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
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
