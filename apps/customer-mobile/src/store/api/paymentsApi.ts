import { apiSlice } from './apiSlice';

export interface CreateIntentRequest {
  orderId: string;
  provider: 'STRIPE' | 'RAZORPAY';
  currency?: string;
}

export interface PaymentIntentResponse {
  intentId: string;
  clientSecret?: string;
  providerIntentId: string;
  amount: number;
  currency: string;
}

export const paymentsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createPaymentIntent: builder.mutation<PaymentIntentResponse, CreateIntentRequest>({
      query: (body) => ({
        url: '/payments/intent',
        method: 'POST',
        body,
      }),
    }),
    mockPaymentWebhook: builder.mutation<{ received: boolean }, { provider: string; payload: any }>({
      // Useful for mock simulation of webhook resolution on the client side since we don't have actual stripe/razorpay SDK integrated in mobile
      query: ({ provider, payload }) => ({
        url: `/payments/webhooks/${provider.toLowerCase()}`,
        method: 'POST',
        body: payload,
        headers: {
          [provider === 'STRIPE' ? 'stripe-signature' : 'x-razorpay-signature']: 'mock_signature',
        },
      }),
      invalidatesTags: ['Order'],
    }),
  }),
  overrideExisting: true,
});

export const { useCreatePaymentIntentMutation, useMockPaymentWebhookMutation } = paymentsApi;
