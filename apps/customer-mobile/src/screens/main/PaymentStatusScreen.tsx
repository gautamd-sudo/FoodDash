import React, { useEffect, useState } from 'react';
import { View, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { H1, H3, Body, Button, Colors } from '@fooddash/ui';
import { useCreatePaymentIntentMutation, useMockPaymentWebhookMutation } from '../../store/api/paymentsApi';
import { formatPrice } from '@fooddash/shared';
import { CommonActions } from '@react-navigation/native';

export default function PaymentStatusScreen({ route, navigation }: any) {
  const { orderId, provider, total } = route.params;

  const [createPaymentIntent, { isLoading: isIntentLoading }] = useCreatePaymentIntentMutation();
  const [mockWebhook, { isLoading: isWebhookLoading }] = useMockPaymentWebhookMutation();

  const [status, setStatus] = useState<'INITIALIZING' | 'PROCESSING' | 'SUCCESS' | 'FAILED'>('INITIALIZING');
  const [intentData, setIntentData] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    initializePayment();
  }, []);

  const initializePayment = async () => {
    try {
      setStatus('INITIALIZING');
      setErrorMessage('');
      const res = await createPaymentIntent({ orderId, provider }).unwrap();
      setIntentData(res);
      
      // In a real app, you would pass `res.clientSecret` to Stripe SDK, or `res.providerIntentId` to Razorpay SDK here.
      // We will mock this behavior by showing a "Pay Now" button to simulate SDK success/failure.
      setStatus('PROCESSING');
    } catch (error: any) {
      setStatus('FAILED');
      setErrorMessage(error?.data?.message || 'Could not initialize payment.');
    }
  };

  const simulateSDKPayment = async (success: boolean) => {
    if (!intentData) return;
    
    setStatus('PROCESSING');

    try {
      if (provider === 'STRIPE') {
        const payload = {
          type: success ? 'payment_intent.succeeded' : 'payment_intent.payment_failed',
          data: {
            object: {
              id: intentData.providerIntentId,
              latest_charge: 'ch_mock123'
            }
          }
        };
        await mockWebhook({ provider: 'STRIPE', payload }).unwrap();
      } else if (provider === 'RAZORPAY') {
        const payload = {
          event: success ? 'payment.captured' : 'payment.failed',
          payload: {
            payment: {
              entity: {
                id: 'pay_mock123',
                order_id: intentData.providerIntentId,
                amount: intentData.amount,
                currency: intentData.currency
              }
            }
          }
        };
        await mockWebhook({ provider: 'RAZORPAY', payload }).unwrap();
      }

      if (success) {
        setStatus('SUCCESS');
      } else {
        setStatus('FAILED');
        setErrorMessage('Payment was declined by your bank.');
      }
    } catch (err) {
      setStatus('FAILED');
      setErrorMessage('Webhook simulation failed.');
    }
  };

  const handleContinue = () => {
    // Reset stack to Home and navigate to OrderTracking
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [
          { name: 'HomeTab' },
          { name: 'OrderTracking', params: { orderId } },
        ],
      })
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {status === 'INITIALIZING' && (
          <>
            <ActivityIndicator size="large" color={Colors.light.primary} style={{ marginBottom: 24 }} />
            <H3>Initializing Secure Payment...</H3>
            <Body style={{ marginTop: 8 }}>Connecting to {provider}</Body>
          </>
        )}

        {status === 'PROCESSING' && intentData && (
          <>
            <H1 style={{ marginBottom: 16 }}>{formatPrice(total)}</H1>
            <Body style={{ marginBottom: 32, textAlign: 'center' }}>
              Select an option below to simulate the {provider} SDK outcome.
            </Body>

            {isWebhookLoading ? (
              <ActivityIndicator size="large" color={Colors.light.primary} />
            ) : (
              <View style={{ width: '100%', gap: 16 }}>
                <Button variant="primary" onPress={() => simulateSDKPayment(true)}>
                  Simulate Successful Payment
                </Button>
                <Button variant="outline" onPress={() => simulateSDKPayment(false)}>
                  Simulate Failed Payment
                </Button>
              </View>
            )}
          </>
        )}

        {status === 'SUCCESS' && (
          <>
            <View style={styles.successCircle}>
              <H1 style={{ color: 'white' }}>✓</H1>
            </View>
            <H1 style={{ marginBottom: 16 }}>Payment Successful</H1>
            <Body style={{ marginBottom: 32, textAlign: 'center' }}>
              Your order is now being sent to the restaurant!
            </Body>
            <Button variant="primary" onPress={handleContinue} style={{ width: '100%' }}>
              Track My Order
            </Button>
          </>
        )}

        {status === 'FAILED' && (
          <>
            <View style={styles.errorCircle}>
              <H1 style={{ color: 'white' }}>!</H1>
            </View>
            <H3 style={{ marginBottom: 16 }}>Payment Failed</H3>
            <Body style={{ marginBottom: 32, textAlign: 'center', color: Colors.light.error }}>
              {errorMessage}
            </Body>
            
            <View style={{ width: '100%', gap: 16 }}>
              <Button variant="primary" onPress={initializePayment}>
                Try Again
              </Button>
              <Button variant="ghost" onPress={() => navigation.goBack()}>
                Use a Different Method
              </Button>
            </View>
          </>
        )}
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  errorCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.light.error,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  }
});
