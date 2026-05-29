import React, { useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { H1, Body, Colors } from '@fooddash/ui';

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <H1 style={styles.logoEmoji}>🚗</H1>
        </View>
        <H1 style={styles.title}>FoodDash</H1>
        <Body style={styles.tagline}>Deliver food, earn money.</Body>
      </View>

      <View style={styles.loaderContainer}>
        <ActivityIndicator size="small" color="#ffffff" />
        <Body style={styles.loadingText}>INITIALIZING</Body>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 16,
  },
  logoEmoji: {
    fontSize: 48,
    textAlign: 'center',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 18,
    color: '#ffffff',
    opacity: 0.9,
    marginTop: 8,
  },
  loaderContainer: {
    position: 'absolute',
    bottom: 64,
    alignItems: 'center',
    gap: 8,
  },
  loadingText: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.6,
    letterSpacing: 2,
    marginTop: 8,
  },
});
