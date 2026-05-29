import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { H1, Body, Button, Colors } from '@fooddash/ui';
import { useAppDispatch } from '../../store';
import { setCredentials } from '../../store/slices/authSlice';

export default function OTPScreen({ route, navigation }: any) {
  const { phone = '+1 (555) 000-1234', driverProfile = null, user = null } = route.params || {};
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(59);
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();

  const inputRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChangeText = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text.length === 1 && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      const newCode = [...code];
      newCode[index - 1] = '';
      setCode(newCode);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const verificationCode = code.join('');
    if (verificationCode.length < 6) {
      Alert.alert('Error', 'Please enter the 6-digit code');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // In a real app, verify code with backend. If credentials were provided by Register/Login screen, use them.
      const resolvedUser = user || {
        id: 'drv-user-201',
        name: 'Robert Driver',
        email: 'driver@fooddash.com',
        phone: phone,
        role: 'DRIVER',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const resolvedProfile = driverProfile || {
        id: 'drv-profile-201',
        userId: resolvedUser.id,
        vehicleInfo: {
          make: 'Toyota',
          model: 'Prius',
          year: 2018,
          licensePlate: '7XYZ89',
        },
        isOnline: false,
        rating: 4.9,
        acceptanceRate: 98,
        weeklyEarnings: 45000,
      };

      dispatch(
        setCredentials({
          user: resolvedUser,
          token: 'mock-jwt-driver-token',
          driverProfile: resolvedProfile,
        }),
      );
    }, 1000);
  };

  const handleResend = () => {
    setTimer(59);
    Alert.alert('Success', 'Verification code resent');
  };

  const formatTimer = () => {
    const mins = Math.floor(timer / 60);
    const secs = timer % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Body style={styles.backButton}>← Back</Body>
        </TouchableOpacity>
        <H1 style={styles.headerTitle}>FoodDash</H1>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <H1 style={styles.icon}>✉️</H1>
        </View>

        <H1 style={styles.title}>Verify Your Number</H1>
        <Body style={styles.subtitle}>
          We've sent a 6-digit verification code to{' '}
          <Body style={{ fontWeight: 'bold' }}>{phone}</Body>
        </Body>

        <View style={styles.otpContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[styles.otpInput, digit ? styles.filledInput : null]}
              value={digit}
              onChangeText={(text) => handleChangeText(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        {timer > 0 ? (
          <Body style={styles.timerText}>
            Resend code in{' '}
            <Body style={{ color: Colors.light.secondary, fontWeight: 'bold' }}>
              {formatTimer()}
            </Body>
          </Body>
        ) : (
          <TouchableOpacity onPress={handleResend}>
            <Body style={styles.resendText}>Resend Code</Body>
          </TouchableOpacity>
        )}

        <Button
          onPress={handleVerify}
          loading={loading}
          variant="primary"
          size="lg"
          style={styles.verifyBtn}
        >
          Verify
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    height: 56,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  backButton: {
    color: Colors.light.primary,
    fontWeight: '600',
    width: 60,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.primary,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(0, 109, 52, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: Colors.light.onSurface,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: 32,
    maxWidth: 280,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 320,
    marginBottom: 24,
  },
  otpInput: {
    width: 44,
    height: 56,
    borderWidth: 2,
    borderColor: Colors.light.outlineVariant,
    borderRadius: 12,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: Colors.light.surfaceContainerLowest,
    color: Colors.light.onSurface,
  },
  filledInput: {
    borderColor: Colors.light.primary,
  },
  timerText: {
    color: Colors.light.onSurfaceVariant,
    fontSize: 14,
    marginBottom: 40,
  },
  resendText: {
    color: Colors.light.primary,
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 40,
  },
  verifyBtn: {
    width: '100%',
  },
});
