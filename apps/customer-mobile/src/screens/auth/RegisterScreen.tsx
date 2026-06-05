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
import { useAppDispatch } from '../../store';
import { setCredentials } from '../../store/slices/authSlice';

import { useRegisterMutation } from '../../store/api/authApi';

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [referralCode, setReferralCode] = useState('');
  
  const [registerApi, { isLoading: isRegistering }] = useRegisterMutation();
  const dispatch = useAppDispatch();

  const handleRegister = async () => {
    if (!name || !email || !phone || !password) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    try {
      const response = await registerApi({
        name,
        email,
        phone,
        password,
        referralCode: referralCode || undefined,
        role: 'CUSTOMER'
      }).unwrap();
      
      dispatch(
        setCredentials({
          user: response.user,
          token: response.accessToken,
        }),
      );
    } catch (error: any) {
      Alert.alert('Registration Failed', error?.data?.message || 'Failed to create account');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <H1 style={{ color: Colors.light.primary, fontWeight: 'bold' }}>Register</H1>
          <Body style={{ marginTop: 8, color: Colors.light.onSurfaceVariant }}>
            Create an account to order from local favorites.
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
          <TextInput
            placeholder="Password"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
          />
          <TextInput
            placeholder="Referral Code (Optional)"
            style={styles.input}
            value={referralCode}
            onChangeText={setReferralCode}
            autoCapitalize="characters"
          />

          <Button
            onPress={handleRegister}
            loading={isRegistering}
            variant="primary"
            size="lg"
            style={{ marginTop: 16 }}
          >
            Create Account
          </Button>

          <Button
            onPress={() => navigation.navigate('Login')}
            variant="ghost"
            style={{ marginTop: 12 }}
          >
            Already have an account? Log In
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
    marginBottom: 32,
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
