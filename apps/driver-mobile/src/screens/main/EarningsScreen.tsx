import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { H2, H3, Body, Caption, Colors } from '@fooddash/ui';
import { useAppSelector } from '../../store';
import { formatPrice } from '@fooddash/shared';

export default function EarningsScreen() {
  const pastDeliveries = useAppSelector((state) => state.orders.pastDeliveries);

  const baseEarnings = 45000;
  const tripEarnings = pastDeliveries.reduce(
    (sum, order) => sum + (order.deliveryFee + order.tipAmount),
    0,
  );
  const totalEarnings = baseEarnings + tripEarnings;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Earnings</H2>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={[styles.card, { backgroundColor: Colors.light.primary }]}>
          <Caption style={{ color: '#ffffff' }}>THIS WEEK'S EARNINGS</Caption>
          <H2 style={{ color: '#ffffff', fontWeight: 'bold', marginTop: 8 }}>
            {formatPrice(totalEarnings)}
          </H2>
        </View>

        <View style={styles.statsGrid}>
          <View
            style={[
              styles.statItem,
              {
                backgroundColor: Colors.light.surfaceContainerLowest,
                borderColor: Colors.light.outlineVariant,
              },
            ]}
          >
            <Caption style={{ color: Colors.light.outline }}>TRIPS</Caption>
            <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginTop: 4 }}>
              {15 + pastDeliveries.length}
            </H2>
          </View>
          <View
            style={[
              styles.statItem,
              {
                backgroundColor: Colors.light.surfaceContainerLowest,
                borderColor: Colors.light.outlineVariant,
              },
            ]}
          >
            <Caption style={{ color: Colors.light.outline }}>ONLINE HRS</Caption>
            <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginTop: 4 }}>
              18.5
            </H2>
          </View>
        </View>

        <H3
          style={{
            fontWeight: 'bold',
            color: Colors.light.onSurface,
            marginTop: 24,
            marginBottom: 12,
          }}
        >
          Trip History
        </H3>
        {pastDeliveries.length === 0 ? (
          <Body
            style={{
              color: Colors.light.onSurfaceVariant,
              fontStyle: 'italic',
              textAlign: 'center',
              marginTop: 12,
            }}
          >
            No trips completed this shift yet.
          </Body>
        ) : (
          pastDeliveries.map((delivery, idx) => (
            <View
              key={idx}
              style={[styles.historyRow, { borderBottomColor: Colors.light.outlineVariant }]}
            >
              <View>
                <Body style={{ fontWeight: '600', color: Colors.light.onSurface }}>
                  Completed Delivery
                </Body>
                <Caption style={{ color: Colors.light.outline }}>Order ID: {delivery.id}</Caption>
              </View>
              <Body style={{ fontWeight: 'bold', color: Colors.light.primary }}>
                {formatPrice(delivery.deliveryFee + delivery.tipAmount)}
              </Body>
            </View>
          ))
        )}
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
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 0.5,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 0.5,
  },
});
