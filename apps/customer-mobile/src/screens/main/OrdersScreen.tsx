import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { H2, H3, Body, Caption, Colors } from '@fooddash/ui';

const MOCK_ACTIVE_ORDERS = [
  {
    id: 'FD-8921',
    restaurantName: 'Burger Craft',
    status: 'PREPARING',
    statusLabel: 'Chef is preparing your meal',
    totalText: '$25.99',
    itemSummary: '1x Classic Wagyu Burger, 1x Truffle Fries',
    createdAt: 'Just now',
  },
];

const MOCK_PAST_ORDERS = [
  {
    id: 'FD-4421',
    restaurantName: 'Pizza Di Roma',
    status: 'DELIVERED',
    statusLabel: 'Delivered May 28, 2026',
    totalText: '$34.50',
    itemSummary: '1x Margherita Pizza, 1x Garlic Bread',
  },
  {
    id: 'FD-1033',
    restaurantName: 'Sushi Zen',
    status: 'DELIVERED',
    statusLabel: 'Delivered May 25, 2026',
    totalText: '$58.00',
    itemSummary: '2x Salmon Roll, 1x Miso Soup',
  },
];

export default function OrdersScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>My Orders</H2>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Active Orders */}
        <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginBottom: 12 }}>
          Active Orders
        </H3>
        {MOCK_ACTIVE_ORDERS.map((order) => (
          <TouchableOpacity
            key={order.id}
            style={[styles.card, { borderColor: Colors.light.primary, borderWidth: 1 }]}
            onPress={() => navigation.navigate('OrderTracking', { orderId: order.id })}
          >
            <View style={styles.cardHeader}>
              <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
                {order.restaurantName}
              </H3>
              <Body style={{ color: Colors.light.primary, fontWeight: 'bold' }}>
                {order.status}
              </Body>
            </View>
            <Body style={{ marginTop: 4, color: Colors.light.onSurfaceVariant }}>
              {order.itemSummary}
            </Body>
            <View style={[styles.cardFooter, { borderTopColor: Colors.light.outlineVariant }]}>
              <Caption style={{ color: Colors.light.outline }}>{order.createdAt}</Caption>
              <Body style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
                {order.totalText}
              </Body>
            </View>
          </TouchableOpacity>
        ))}

        {/* Past Orders */}
        <H3
          style={{
            fontWeight: 'bold',
            color: Colors.light.onSurface,
            marginTop: 24,
            marginBottom: 12,
          }}
        >
          Past Orders
        </H3>
        {MOCK_PAST_ORDERS.map((order) => (
          <View key={order.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
                {order.restaurantName}
              </H3>
              <Caption style={{ color: Colors.light.onSurfaceVariant }}>
                {order.statusLabel}
              </Caption>
            </View>
            <Body style={{ marginTop: 4, color: Colors.light.onSurfaceVariant }}>
              {order.itemSummary}
            </Body>
            <View style={[styles.cardFooter, { borderTopColor: Colors.light.outlineVariant }]}>
              <Caption style={{ color: Colors.light.outline }}>ID: {order.id}</Caption>
              <Body style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
                {order.totalText}
              </Body>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  card: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 0.5,
    borderColor: Colors.light.outlineVariant,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 0.5,
  },
});
