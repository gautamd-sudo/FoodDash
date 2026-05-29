import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { H1, Body, Button, Colors } from '@fooddash/ui';

const ONBOARDING_PAGES = [
  {
    emoji: '💰',
    title: 'Earn on Your Terms',
    description:
      'Deliver food from local restaurants and get paid weekly. Track your earnings live on the map.',
  },
  {
    emoji: '⏰',
    title: 'Flexible Hours',
    description:
      'Choose when you want to work. Go online anytime and pick up requests near your location.',
  },
  {
    emoji: '📍',
    title: 'Easy Navigation',
    description:
      'Get turn-by-turn directions to the merchant and customer. We handle routing details for you.',
  },
];

export default function OnboardingScreen({ navigation }: any) {
  const [currentPage, setCurrentPage] = useState(0);

  const handleNext = () => {
    if (currentPage < ONBOARDING_PAGES.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      navigation.replace('Login');
    }
  };

  const handleSkip = () => {
    navigation.replace('Login');
  };

  const page = ONBOARDING_PAGES[currentPage];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <H1 style={styles.logoText}>FoodDash</H1>
        <TouchableOpacity onPress={handleSkip}>
          <Body style={styles.skipText}>Skip</Body>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.illustrationContainer}>
          <H1 style={styles.illustrationEmoji}>{page.emoji}</H1>
        </View>

        <H1 style={styles.title}>{page.title}</H1>
        <Body style={styles.description}>{page.description}</Body>
      </View>

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {ONBOARDING_PAGES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentPage
                  ? { backgroundColor: Colors.light.primary, width: 24 }
                  : { backgroundColor: Colors.light.outlineVariant },
              ]}
            />
          ))}
        </View>

        <Button onPress={handleNext} variant="primary" size="lg" style={styles.button}>
          {currentPage === ONBOARDING_PAGES.length - 1 ? 'Get Started' : 'Next'}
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
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.light.primary,
  },
  skipText: {
    color: Colors.light.onSurfaceVariant,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  illustrationContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: Colors.light.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  illustrationEmoji: {
    fontSize: 72,
    textAlign: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: Colors.light.onSurface,
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: Colors.light.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    marginBottom: 32,
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    width: 8,
  },
  button: {
    width: '100%',
  },
});
