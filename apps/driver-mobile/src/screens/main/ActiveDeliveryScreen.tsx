import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { H2, H3, Body, Caption, Button, Colors } from '@fooddash/ui';
import { useAppSelector, useAppDispatch } from '../../store';
import { updateOrderStatus, completeOrder } from '../../store/slices/ordersSlice';
import { updateDriverAvailability } from '../../store/slices/driverProfileSlice';

export default function ActiveDeliveryScreen({ navigation }: any) {
  const activeOrder = useAppSelector((state) => state.orders.activeOrder);
  const dispatch = useAppDispatch();

  if (!activeOrder) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Body style={{ color: Colors.light.onSurface }}>No active delivery in progress.</Body>
          <Button onPress={() => navigation.navigate('DashboardTab')} style={{ marginTop: 16 }}>
            Back to Dashboard
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  const getStepDetails = () => {
    switch (activeOrder.status) {
      case 'ACCEPTED':
        return {
          title: 'Navigate to Restaurant',
          address: 'Burger Craft (555 Market St)',
          btnText: 'Confirm Arrival at Restaurant',
          nextStatus: 'ARRIVED_MERCHANT' as const,
        };
      case 'ARRIVED_MERCHANT':
        return {
          title: 'Pick Up Order',
          address: 'Collect order FD-8921 at counter',
          btnText: 'Confirm Pickup',
          nextStatus: 'PICKED_UP' as const,
        };
      case 'PICKED_UP':
      default:
        return {
          title: 'Navigate to Customer',
          address: activeOrder.deliveryAddress,
          btnText: 'Confirm Delivery Completed',
          nextStatus: null,
        };
    }
  };

  const step = getStepDetails();

  const handleAction = async () => {
    if (step.nextStatus) {
      dispatch(updateOrderStatus(step.nextStatus));
    } else {
      dispatch(completeOrder());
      await dispatch(updateDriverAvailability('ONLINE')).unwrap();
      navigation.navigate('DashboardTab');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Active Delivery</H2>
      </View>

      <View style={styles.content}>
        <View
          style={[
            styles.taskCard,
            {
              backgroundColor: Colors.light.surfaceContainerLowest,
              borderColor: Colors.light.outlineVariant,
            },
          ]}
        >
          <Caption style={{ color: Colors.light.primary, fontWeight: 'bold' }}>
            CURRENT TASK
          </Caption>
          <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginTop: 4 }}>
            {step.title}
          </H3>
          <Body style={{ color: Colors.light.onSurfaceVariant, marginTop: 8 }}>
            📍 {step.address}
          </Body>
        </View>

        <View
          style={[
            styles.mapPlaceholder,
            {
              backgroundColor: Colors.light.surfaceContainerHigh,
              borderWidth: 1,
              borderColor: Colors.light.outlineVariant,
            },
          ]}
        >
          <Body style={{ color: Colors.light.onSurface, fontSize: 16, fontWeight: 'bold' }}>
            🗺️ Route Navigation
          </Body>
          <Body
            style={{
              color: Colors.light.onSurfaceVariant,
              fontSize: 14,
              textAlign: 'center',
              marginTop: 4,
              paddingHorizontal: 16,
            }}
          >
            Tap below to open turn-by-turn navigation overlay.
          </Body>
          <Button
            onPress={() => navigation.navigate('MapNavigation')}
            variant="outline"
            size="sm"
            style={{ marginTop: 12 }}
          >
            Open Fullscreen Map
          </Button>
        </View>

        <Button onPress={handleAction} variant="primary" size="lg" style={{ marginTop: 'auto' }}>
          {step.btnText}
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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  header: {
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  taskCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 0.5,
    marginBottom: 24,
  },
  mapPlaceholder: {
    flex: 1,
    maxHeight: 300,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
});
