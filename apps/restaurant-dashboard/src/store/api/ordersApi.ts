import { apiSlice } from './apiSlice';
import { Order, OrderStatus } from '@fooddash/types';

export const ordersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query<Order[], { restaurantId?: string } | void>({
      query: (arg) => {
        if (arg?.restaurantId) {
          return `/orders?restaurantId=${arg.restaurantId}`;
        }
        return '/orders';
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Order' as const, id })),
              { type: 'Order', id: 'LIST' },
            ]
          : [{ type: 'Order', id: 'LIST' }],
    }),
    updateOrderStatus: builder.mutation<
      Order,
      { id: string; status: OrderStatus; estimatedPrepTime?: number }
    >({
      query: ({ id, ...patch }) => ({
        url: `/orders/${id}/status`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Order', id }, { type: 'Order', id: 'LIST' }],
    }),
  }),
});

export const { useGetOrdersQuery, useUpdateOrderStatusMutation } = ordersApi;
