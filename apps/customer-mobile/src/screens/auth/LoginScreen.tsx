import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { H1, Body, Button, Colors } from '@fooddash/ui';
import { useAppDispatch } from '../../store';
import { setCredentials } from '../../store/slices/authSlice';
import { TextInput } from 'react-native'; // Fallback if Input.native needs wrapper, but we can import Input from @fooddash/ui

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setLoading(true);
    // Simulate API Response after 1s
    setTimeout(() => {
      setLoading(false);
      dispatch(
        setCredentials({
          user: {
            id: 'cust-101',
            name: 'John Doe',
            email: email,
            phone: '+1 555-0199',
            role: 'CUSTOMER',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          token: 'mock-jwt-token-value',
        }),
      );
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <H1 style={{ color: Colors.light.primary, fontWeight: 'bold' }}>FoodDash</H1>
          <Body style={{ marginTop: 8, color: Colors.light.onSurfaceVariant }}>
            Delicious food, delivered to your door step.
          </Body>
        </View>

        <View style={styles.form}>
          <TextInput
            placeholder="Email Address"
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
            Create an Account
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
