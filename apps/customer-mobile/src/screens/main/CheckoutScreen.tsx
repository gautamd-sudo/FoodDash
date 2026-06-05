import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, Alert, TouchableOpacity, ActivityIndicator, TextInput, Switch } from 'react-native';
import { H3, Body, Button, Colors } from '@fooddash/ui';
import { useGetCartQuery, useClearCartMutation } from '../../store/api/cartApi';
import { useGetAddressesQuery } from '../../store/api/addressApi';
import { usePreviewCheckoutMutation } from '../../store/api/checkoutApi';
import { useCreateOrderMutation } from '../../store/api/ordersApi';
import { useGetWalletBalanceQuery } from '../../store/api/walletApi';
import { formatPrice } from '@fooddash/shared';
import { Address } from '@fooddash/types';

export default function CheckoutScreen({ navigation }: any) {
  const { data: cart, isLoading: isCartLoading } = useGetCartQuery();
  const { data: addresses, isLoading: isAddressesLoading } = useGetAddressesQuery();
  const { data: wallet } = useGetWalletBalanceQuery();
  const [clearCart] = useClearCartMutation();
  const [previewCheckout, { data: summary, isLoading: isPreviewLoading, error: previewError }] = usePreviewCheckoutMutation();
  const [createOrder, { isLoading: isOrderCreating }] = useCreateOrderMutation();

  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [instructions, setInstructions] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [isPromoApplied, setIsPromoApplied] = useState(false);
  const [useWallet, setUseWallet] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<'STRIPE' | 'RAZORPAY'>('STRIPE');

  useEffect(() => {
    if (addresses && addresses.length > 0 && !selectedAddress) {
      const defaultAddr = addresses.find(a => a.isDefault) || addresses[0];
      setSelectedAddress(defaultAddr);
    }
  }, [addresses, selectedAddress]);

  useEffect(() => {
    if (cart && cart.items && cart.items.length > 0) {
      previewCheckout({
        items: cart.items,
        promoCode: isPromoApplied ? promoCode : undefined,
        useWallet,
      });
    }
  }, [cart, isPromoApplied, previewCheckout, promoCode, useWallet]);

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    setIsPromoApplied(true);
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      Alert.alert('Error', 'Please select a delivery address');
      return;
    }

    try {
      // 1. Create the backend order
      const order = await createOrder({
        addressId: selectedAddress.id,
        promoCode: isPromoApplied ? promoCode : undefined,
        useWallet,
      }).unwrap();

      // Clear the local cart
      await clearCart().unwrap();

      // Navigate to Payment Status screen
      navigation.navigate('PaymentStatus', {
        orderId: order.id,
        provider: selectedProvider,
        total: summary?.total || order.total,
      });
    } catch (error: any) {
      Alert.alert('Checkout Failed', error?.data?.message || 'Failed to place order. Please try again.');
    }
  };

  if (isCartLoading || isAddressesLoading) {
    return (
      <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Address Selection */}
        <View style={styles.section}>
          <H3 style={styles.sectionTitle}>Delivery Address</H3>
          {addresses && addresses.length > 0 ? (
            <View>
              {addresses.map(addr => (
                <TouchableOpacity
                  key={addr.id}
                  style={[
                    styles.addressCard,
                    selectedAddress?.id === addr.id && styles.selectedAddressCard
                  ]}
                  onPress={() => setSelectedAddress(addr)}
                >
                  <Body style={{ fontWeight: 'bold' }}>{addr.label} {addr.isDefault ? '(Default)' : ''}</Body>
                  <Body>{addr.street}</Body>
                  <Body>{addr.city}, {addr.state} {addr.zipCode}</Body>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <Body>No saved addresses found. Please add one.</Body>
          )}
        </View>

        {/* Delivery Instructions */}
        <View style={styles.section}>
          <H3 style={styles.sectionTitle}>Delivery Instructions</H3>
          <TextInput
            value={instructions}
            onChangeText={setInstructions}
            placeholder="e.g. Leave at door, buzz 123"
            style={styles.input}
          />
        </View>

        {/* Promo Code */}
        <View style={styles.section}>
          <H3 style={styles.sectionTitle}>Promo Code</H3>
          <View style={styles.promoRow}>
            <View style={{ flex: 1, marginRight: 12 }}>
              <TextInput
                value={promoCode}
                onChangeText={(text: string) => {
                  setPromoCode(text);
                  setIsPromoApplied(false);
                }}
                placeholder="Enter promo code"
                style={styles.input}
              />
            </View>
            <Button variant={isPromoApplied && !previewError ? 'outline' : 'primary'} onPress={handleApplyPromo}>
              {isPromoApplied && !previewError ? 'Applied' : 'Apply'}
            </Button>
          </View>
          {isPromoApplied && previewError && (
            <Body style={{ color: Colors.light.error, marginTop: 8 }}>
              {(previewError as any)?.data?.message || 'Invalid promo code'}
            </Body>
          )}
        </View>

        {/* Wallet */}
        {wallet && wallet.balance > 0 && (
          <View style={[styles.section, styles.walletSection]}>
            <View>
              <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Pay with Wallet</H3>
              <Body style={{ color: Colors.light.onSurfaceVariant }}>
                Available balance: {formatPrice(wallet.balance)}
              </Body>
            </View>
            <Switch
              value={useWallet}
              onValueChange={setUseWallet}
              trackColor={{ false: Colors.light.surfaceContainerHigh, true: Colors.light.primaryContainer }}
              thumbColor={useWallet ? Colors.light.primary : '#f4f3f4'}
            />
          </View>
        )}

        {/* Payment Method Selection */}
        {(!summary || summary.total > 0) && (
          <View style={styles.section}>
            <H3 style={styles.sectionTitle}>Payment Method</H3>
          
            <TouchableOpacity 
              style={[styles.paymentCard, selectedProvider === 'STRIPE' && styles.selectedAddressCard]}
              onPress={() => setSelectedProvider('STRIPE')}
            >
              <Body style={{ fontWeight: 'bold' }}>Credit/Debit Card (Stripe)</Body>
              <Body>Pay securely with Visa, Mastercard, Amex</Body>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.paymentCard, { marginTop: 8 }, selectedProvider === 'RAZORPAY' && styles.selectedAddressCard]}
              onPress={() => setSelectedProvider('RAZORPAY')}
            >
              <Body style={{ fontWeight: 'bold' }}>UPI / Netbanking (Razorpay)</Body>
              <Body>Pay securely with Indian Payment Methods</Body>
            </TouchableOpacity>
          </View>
        )}

        {/* Order Summary */}
        <View style={styles.summarySection}>
          <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginBottom: 12 }}>
            Order Summary
          </H3>
          {isPreviewLoading ? (
            <ActivityIndicator color={Colors.light.primary} />
          ) : summary ? (
            <>
              <View style={styles.summaryRow}>
                <Body style={{ color: Colors.light.onSurfaceVariant }}>Subtotal</Body>
                <Body style={{ color: Colors.light.onSurface }}>{formatPrice(summary.subtotal)}</Body>
              </View>
              <View style={styles.summaryRow}>
                <Body style={{ color: Colors.light.onSurfaceVariant }}>Delivery Fee</Body>
                <Body style={{ color: Colors.light.onSurface }}>{formatPrice(summary.deliveryFee)}</Body>
              </View>
              {summary.taxes > 0 && (
                <View style={styles.summaryRow}>
                  <Body style={{ color: Colors.light.onSurfaceVariant }}>Taxes</Body>
                  <Body style={{ color: Colors.light.onSurface }}>{formatPrice(summary.taxes)}</Body>
                </View>
              )}
              {summary.discount > 0 && (
                <View style={styles.summaryRow}>
                  <Body style={{ color: Colors.light.onSurfaceVariant }}>Discount</Body>
                  <Body style={{ color: Colors.light.primary }}>-{formatPrice(summary.discount)}</Body>
                </View>
              )}
              {summary.walletDiscount > 0 && (
                <View style={styles.summaryRow}>
                  <Body style={{ color: Colors.light.onSurfaceVariant }}>Wallet Applied</Body>
                  <Body style={{ color: Colors.light.primary }}>-{formatPrice(summary.walletDiscount)}</Body>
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
                  {formatPrice(summary.total)}
                </H3>
              </View>
            </>
          ) : (
            <Body>Could not load summary.</Body>
          )}
        </View>

      </ScrollView>

      {/* Place Order CTA */}
      <View style={styles.footer}>
        <Button
          onPress={handlePlaceOrder}
          variant="primary"
          size="lg"
          disabled={!summary || isPreviewLoading || isOrderCreating}
        >
          {isOrderCreating ? 'Processing...' : `Place Order ${summary ? `(${formatPrice(summary.total)})` : ''}`}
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
  scrollContent: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: Colors.light.onSurface,
    marginBottom: 12,
  },
  addressCard: {
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: Colors.light.surfaceContainerLowest,
  },
  selectedAddressCard: {
    borderColor: Colors.light.primary,
    backgroundColor: Colors.light.primaryContainer,
  },
  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentCard: {
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    borderRadius: 8,
    backgroundColor: Colors.light.surfaceContainerLowest,
  },
  summarySection: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    borderRadius: 12,
    padding: 16,
    borderWidth: 0.5,
    borderColor: Colors.light.outlineVariant,
    marginBottom: 24,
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
  input: {
    backgroundColor: Colors.light.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: Colors.light.onSurface,
  },
  walletSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
  },
});
