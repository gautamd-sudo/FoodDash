import { apiSlice } from './apiSlice';

export interface CheckoutSummary {
  subtotal: number;
  taxes: number;
  deliveryFee: number;
  discount: number;
  total: number;
}

export const checkoutApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    previewCheckout: builder.mutation<any, { items: any[]; promoCode?: string; addressId?: string; useWallet?: boolean }>({
      query: (body) => ({
        url: `/checkout/preview`,
        method: 'POST',
        body,
      }),
    }),
  }),
  overrideExisting: true,
});

export const { usePreviewCheckoutMutation } = checkoutApi;
