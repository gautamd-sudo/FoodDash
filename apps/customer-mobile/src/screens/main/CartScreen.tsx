import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import { H2, H3, Body, Button, EmptyState, Colors } from '@fooddash/ui';
import { useGetCartQuery, useUpdateCartItemMutation, useClearCartMutation } from '../../store/api/cartApi';
import { formatPrice } from '@fooddash/shared';

export default function CartScreen({ navigation }: any) {
  const { data: cart, isLoading } = useGetCartQuery();
  const [updateQuantity] = useUpdateCartItemMutation();
  const [clearCart] = useClearCartMutation();

  const handleIncreaseQty = async (item: any) => {
    try {
      await updateQuantity({
        itemId: item.id || item._id || item.menuItemId,
        quantity: item.quantity + 1,
      }).unwrap();
    } catch (e) {
      Alert.alert('Error', 'Failed to update quantity');
    }
  };

  const handleDecreaseQty = async (item: any) => {
    try {
      await updateQuantity({
        itemId: item.id || item._id || item.menuItemId,
        quantity: item.quantity - 1,
      }).unwrap();
    } catch (e) {
      Alert.alert('Error', 'Failed to update quantity');
    }
  };

  const handleCheckout = () => {
    if (!cart || !cart.items || cart.items.length === 0) return;
    navigation.navigate('Checkout');
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </SafeAreaView>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <EmptyState
            title="Your Cart is Empty"
            description="Browse local restaurants and add delicious meals to your cart!"
            actionLabel="Explore Restaurants"
            onActionClick={() => navigation.navigate('HomeTab')}
          />
        </View>
      </SafeAreaView>
    );
  }

  // Assuming backend provides these, else fallback to calculation
  const subtotal = cart.subtotal || cart.items.reduce((sum: number, item: any) => sum + item.basePrice * item.quantity, 0);
  const deliveryFee = cart.deliveryFee || 0;
  const serviceFee = cart.serviceFee || (subtotal > 0 ? 150 : 0); // Mock service fee $1.50
  const tax = cart.tax || 0;
  const discountAmount = cart.discountAmount || 0;
  const total = cart.total || (subtotal + deliveryFee + serviceFee + tax - discountAmount);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Review Order</H2>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Cart Items */}
        <View style={styles.cardSection}>
          {cart.items.map((item: any, idx: number) => (
            <View
              key={idx}
              style={[styles.itemRow, { borderBottomColor: Colors.light.outlineVariant }]}
            >
              <View style={styles.itemInfo}>
                <Body style={{ fontWeight: '600', color: Colors.light.onSurface }}>
                  {item.name}
                </Body>
                {item.selectedModifiers && item.selectedModifiers.map((mod: any, mIdx: number) => (
                  <Body key={mIdx} style={{ color: Colors.light.onSurfaceVariant, fontSize: 12 }}>
                    + {mod.name} {mod.price > 0 ? `(${formatPrice(mod.price)})` : ''}
                  </Body>
                ))}
                <Body style={{ color: Colors.light.primary, fontWeight: 'bold', marginTop: 4 }}>
                  {formatPrice(item.basePrice)}
                </Body>
              </View>
              <View style={styles.qtyContainer}>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => handleDecreaseQty(item)}>
                  <Body style={{ fontSize: 18, color: Colors.light.primary }}>-</Body>
                </TouchableOpacity>
                <Body style={{ marginHorizontal: 12, fontWeight: 'bold' }}>{item.quantity}</Body>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => handleIncreaseQty(item)}>
                  <Body style={{ fontSize: 18, color: Colors.light.primary }}>+</Body>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Pricing Summary */}
        <View style={styles.summarySection}>
          <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginBottom: 12 }}>
            Payment Summary
          </H3>
          <View style={styles.summaryRow}>
            <Body style={{ color: Colors.light.onSurfaceVariant }}>Subtotal</Body>
            <Body style={{ color: Colors.light.onSurface }}>{formatPrice(subtotal)}</Body>
          </View>
          <View style={styles.summaryRow}>
            <Body style={{ color: Colors.light.onSurfaceVariant }}>Delivery Fee</Body>
            <Body style={{ color: Colors.light.onSurface }}>{formatPrice(deliveryFee)}</Body>
          </View>
          <View style={styles.summaryRow}>
            <Body style={{ color: Colors.light.onSurfaceVariant }}>Service Fee</Body>
            <Body style={{ color: Colors.light.onSurface }}>{formatPrice(serviceFee)}</Body>
          </View>
          {tax > 0 && (
            <View style={styles.summaryRow}>
              <Body style={{ color: Colors.light.onSurfaceVariant }}>Tax</Body>
              <Body style={{ color: Colors.light.onSurface }}>{formatPrice(tax)}</Body>
            </View>
          )}
          {discountAmount > 0 && (
            <View style={styles.summaryRow}>
              <Body style={{ color: Colors.light.onSurfaceVariant }}>Discount</Body>
              <Body style={{ color: Colors.light.primary }}>-{formatPrice(discountAmount)}</Body>
            </View>
          )}
          <View
            style={[
              styles.summaryRow,
              {
                borderTopWidth: 0.5,
                borderTopColor: Colors.light.outlineVariant,
                paddingTop: 12,
                marginTop: 12,
              },
            ]}
          >
            <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Total</H3>
            <H3 style={{ fontWeight: 'bold', color: Colors.light.primary }}>
              {formatPrice(total)}
            </H3>
          </View>
        </View>
      </ScrollView>

      {/* Checkout CTA */}
      <View style={styles.footer}>
        <Button onPress={handleCheckout} variant="primary" size="lg">
          Checkout ({formatPrice(total)})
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
  emptyContainer: {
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
  scrollContent: {
    padding: 16,
  },
  cardSection: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 0.5,
    borderColor: Colors.light.outlineVariant,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
  },
  itemInfo: {
    flex: 1,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summarySection: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    borderRadius: 12,
    padding: 16,
    borderWidth: 0.5,
    borderColor: Colors.light.outlineVariant,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  footer: {
    padding: 16,
    borderTopWidth: 0.5,
    borderTopColor: Colors.light.outlineVariant,
    backgroundColor: Colors.light.surfaceContainerLowest,
  },
});
