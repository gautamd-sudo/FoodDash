import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { H2, H3, Body, Caption, Colors, Button } from '@fooddash/ui';
import { useGetOrderByIdQuery, useReorderMutation } from '../../store/api/ordersApi';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function OrderDetailsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { orderId } = route.params;

  const { data: order, isLoading } = useGetOrderByIdQuery(orderId);
  const [reorder, { isLoading: isReordering }] = useReorderMutation();

  const handleReorder = async () => {
    try {
      await reorder(orderId).unwrap();
      navigation.navigate('Cart');
    } catch (error) {
      console.error('Failed to reorder', error);
      // Handle error if needed
    }
  };

  if (isLoading || !order) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </SafeAreaView>
    );
  }

  const restaurantName = (order as any).restaurant?.name || 'Restaurant';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <H2 style={styles.title}>Order #{order.id.slice(-6).toUpperCase()}</H2>
        <Body style={styles.status}>{order.status}</Body>

        <View style={styles.section}>
          <H3 style={styles.sectionTitle}>{restaurantName}</H3>
          {order.items?.map((item: any, index: number) => (
            <View key={index} style={styles.itemRow}>
              <View style={styles.itemLeft}>
                <Body style={styles.itemQty}>{item.quantity}x</Body>
                <View>
                  <Body style={styles.itemName}>{item.name}</Body>
                  {item.selectedModifiers?.map((mod: any, idx: number) => (
                    <Caption key={idx} style={styles.itemModifier}>+ {mod.name}</Caption>
                  ))}
                </View>
              </View>
              <Body style={styles.itemPrice}>
                ${((item.basePrice + (item.selectedModifiers?.reduce((sum: number, mod: any) => sum + mod.price, 0) || 0)) * item.quantity).toFixed(2)}
              </Body>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <H3 style={styles.sectionTitle}>Delivery Address</H3>
          <Body style={styles.addressText}>{order.deliveryAddress}</Body>
        </View>

        <View style={styles.section}>
          <H3 style={styles.sectionTitle}>Summary</H3>
          <View style={styles.summaryRow}>
            <Body>Subtotal</Body>
            <Body>${(order.subtotal || 0).toFixed(2)}</Body>
          </View>
          <View style={styles.summaryRow}>
            <Body>Delivery Fee</Body>
            <Body>${(order.deliveryFee || 0).toFixed(2)}</Body>
          </View>
          {!!order.discountAmount && (
            <View style={styles.summaryRow}>
              <Body style={{ color: Colors.light.primary }}>Discount</Body>
              <Body style={{ color: Colors.light.primary }}>-${order.discountAmount.toFixed(2)}</Body>
            </View>
          )}
          <View style={styles.summaryRow}>
            <Body>Tip</Body>
            <Body>${(order.tipAmount || 0).toFixed(2)}</Body>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <H3 style={{ fontWeight: 'bold' }}>Total</H3>
            <H3 style={{ fontWeight: 'bold' }}>${(order.total || 0).toFixed(2)}</H3>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {order.status === 'DELIVERED' && (
          <Button
            variant="outline"
            style={{ marginBottom: 12 }}
            onPress={() => navigation.navigate('RateOrder', { order })}
          >
            Rate Order
          </Button>
        )}
        <Button
          title="Reorder"
          onPress={handleReorder}
          loading={isReordering}
          style={styles.reorderBtn}
        />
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
    backgroundColor: Colors.light.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  status: {
    color: Colors.light.primary,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  section: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 0.5,
    borderColor: Colors.light.outlineVariant,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  itemLeft: {
    flexDirection: 'row',
    flex: 1,
  },
  itemQty: {
    fontWeight: 'bold',
    marginRight: 8,
    color: Colors.light.onSurfaceVariant,
  },
  itemName: {
    fontWeight: 'bold',
  },
  itemModifier: {
    color: Colors.light.onSurfaceVariant,
  },
  itemPrice: {
    fontWeight: 'bold',
    marginLeft: 8,
  },
  addressText: {
    color: Colors.light.onSurfaceVariant,
    lineHeight: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 0.5,
    borderTopColor: Colors.light.outlineVariant,
  },
  footer: {
    padding: 16,
    borderTopWidth: 0.5,
    borderTopColor: Colors.light.outlineVariant,
    backgroundColor: Colors.light.surfaceContainerLowest,
  },
  reorderBtn: {
    width: '100%',
  },
});
