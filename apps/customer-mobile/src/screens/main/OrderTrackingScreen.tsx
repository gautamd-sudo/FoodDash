import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { H2, H3, Body, Caption, Button, Colors } from '@fooddash/ui';

const STEPS = ['Ordered', 'Accepted', 'Preparing', 'Ready', 'Delivered'];

export default function OrderTrackingScreen({ route, navigation }: any) {
  const { orderId } = route.params;
  const [currentStep, setCurrentStep] = useState(2); // Start at "Preparing" for mock demo

  // Simulate progress steps over time
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 8000); // Progress every 8s
    return () => clearInterval(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Back to Home */}
      <View style={styles.backBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('HomeTab')}>
          <Body style={{ color: Colors.light.primary, fontWeight: 'bold' }}>← Back to Home</Body>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.headerInfo}>
          <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Tracking Order</H2>
          <Caption style={{ marginTop: 4, color: Colors.light.outline }}>ID: {orderId}</Caption>
        </View>

        {/* ETA card */}
        <View style={[styles.etaCard, { backgroundColor: Colors.light.primaryContainer }]}>
          <H3 style={{ color: Colors.light.onPrimaryContainer, fontWeight: 'bold' }}>
            Estimated Arrival
          </H3>
          <H2 style={{ color: Colors.light.onPrimaryContainer, fontWeight: 'bold', marginTop: 8 }}>
            15-25 mins
          </H2>
        </View>

        {/* Tracking progress */}
        <View style={styles.progressSection}>
          <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginBottom: 20 }}>
            Order Status
          </H3>
          {STEPS.map((step, idx) => {
            const isCompleted = idx <= currentStep;
            const isCurrent = idx === currentStep;

            return (
              <View key={step} style={styles.stepRow}>
                <View style={styles.indicatorWrapper}>
                  <View
                    style={[
                      styles.dot,
                      {
                        backgroundColor: isCompleted
                          ? Colors.light.primary
                          : Colors.light.surfaceContainerHigh,
                        borderColor: isCurrent ? Colors.light.primaryContainer : 'transparent',
                        borderWidth: isCurrent ? 4 : 0,
                      },
                    ]}
                  />
                  {idx < STEPS.length - 1 && (
                    <View
                      style={[
                        styles.line,
                        {
                          backgroundColor:
                            idx < currentStep
                              ? Colors.light.primary
                              : Colors.light.surfaceContainerHigh,
                        },
                      ]}
                    />
                  )}
                </View>
                <View style={styles.stepText}>
                  <Body
                    style={{
                      fontWeight: isCurrent ? 'bold' : 'normal',
                      color: isCompleted ? Colors.light.onSurface : Colors.light.onSurfaceVariant,
                    }}
                  >
                    {step}
                  </Body>
                </View>
              </View>
            );
          })}
        </View>

        <Button
          onPress={() => navigation.navigate('HomeTab')}
          variant="outline"
          size="lg"
          style={{ marginTop: 'auto' }}
        >
          Explore More Restaurants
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
  backBar: {
    height: 48,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  backBtn: {
    alignSelf: 'flex-start',
  },
  content: {
    padding: 24,
    flex: 1,
  },
  headerInfo: {
    marginBottom: 24,
  },
  etaCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 32,
  },
  progressSection: {
    paddingLeft: 8,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    height: 60,
  },
  indicatorWrapper: {
    alignItems: 'center',
    width: 24,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    zIndex: 1,
  },
  line: {
    width: 2,
    height: 50,
    position: 'absolute',
    top: 14,
  },
  stepText: {
    marginLeft: 16,
    marginTop: -2,
  },
});
