import { apiSlice } from './apiSlice';
import { Order, OrderTimelineEvent } from '@fooddash/types';

export const ordersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOrderTimeline: builder.query<OrderTimelineEvent[], string>({
      query: (orderId) => `/timeline/${orderId}`,
      providesTags: ['Order'],
    }),
    getOrders: builder.query<{ orders: Order[]; total: number; page: number; limit: number }, { page?: number; limit?: number; type?: 'current' | 'past'; search?: string }>({
      query: (params) => ({
        url: '/customer/orders',
        params,
      }),
      providesTags: ['Order'],
    }),
    getOrderById: builder.query<Order, string>({
      query: (orderId) => `/orders/${orderId}`,
      providesTags: (result, error, arg) => [{ type: 'Order', id: arg }],
    }),
    reorder: builder.mutation<Order, string>({
      query: (orderId) => ({
        url: `/customer/orders/${orderId}/reorder`,
        method: 'POST',
      }),
      invalidatesTags: ['Order', 'Cart'],
    }),
    createOrder: builder.mutation<Order, { addressId: string; promoCode?: string; useWallet?: boolean }>({
      query: (body) => ({
        url: `/orders`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Order', 'Cart'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetOrderTimelineQuery,
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useReorderMutation,
  useCreateOrderMutation,
} = ordersApi;
