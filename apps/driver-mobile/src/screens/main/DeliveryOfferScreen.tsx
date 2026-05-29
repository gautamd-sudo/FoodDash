import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { H2, H3, Body, Caption, Button, Colors } from '@fooddash/ui';
import { useAppDispatch } from '../../store';
import { acceptOrder } from '../../store/slices/ordersSlice';
import { formatPrice } from '@fooddash/shared';

export default function DeliveryOfferScreen({ route, navigation }: any) {
  const { order } = route.params;
  const dispatch = useAppDispatch();

  const handleAccept = () => {
    dispatch(
      acceptOrder({
        id: order.id,
        customerId: 'cust-101',
        restaurantId: 'rest-1',
        items: [],
        status: 'ACCEPTED',
        subtotal: 1800,
        deliveryFee: 300,
        tipAmount: 200,
        discountAmount: 0,
        total: 2300,
        deliveryAddress: order.customerAddress,
        paymentMethod: 'CARD',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }),
    );
    navigation.navigate('ActiveDelivery');
  };

  const handleReject = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={[styles.offerBadge, { backgroundColor: Colors.light.secondary }]}>
          <Body style={{ color: '#ffffff', fontWeight: 'bold' }}>NEW DELIVERY OFFER</Body>
        </View>

        <View style={[styles.earningsCard, { backgroundColor: Colors.light.primary }]}>
          <Caption style={{ color: '#ffffff' }}>Guaranteed Earnings</Caption>
          <H2 style={{ color: '#ffffff', fontWeight: 'bold', marginTop: 4 }}>
            {formatPrice(order.estimatedEarnings)}
          </H2>
          <Body style={{ color: '#ffffff', marginTop: 4 }}>Distance: {order.deliveryDistance}</Body>
        </View>

        <View style={styles.locationSection}>
          <View style={styles.locRow}>
            <Body style={{ fontSize: 20 }}>🏪</Body>
            <View style={styles.locInfo}>
              <Caption style={{ color: Colors.light.outline }}>PICKUP</Caption>
              <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
                {order.restaurantName}
              </H3>
              <Body style={{ color: Colors.light.onSurfaceVariant }}>
                {order.restaurantAddress}
              </Body>
            </View>
          </View>

          <View style={styles.locRow}>
            <Body style={{ fontSize: 20 }}>📍</Body>
            <View style={styles.locInfo}>
              <Caption style={{ color: Colors.light.outline }}>DROP OFF</Caption>
              <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Customer</H3>
              <Body style={{ color: Colors.light.onSurfaceVariant }}>{order.customerAddress}</Body>
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            onPress={handleAccept}
            variant="primary"
            size="lg"
            style={{ flex: 1, marginRight: 12 }}
          >
            Accept Offer
          </Button>
          <Button onPress={handleReject} variant="outline" size="lg">
            Decline
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  offerBadge: {
    alignSelf: 'center',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 24,
  },
  earningsCard: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 32,
  },
  locationSection: {
    marginBottom: 40,
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  locInfo: {
    marginLeft: 16,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
