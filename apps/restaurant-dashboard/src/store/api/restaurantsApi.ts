import { apiSlice } from './apiSlice';

export const restaurantsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRestaurants: builder.query<any[], void>({
      query: () => '/restaurants',
      providesTags: ['Restaurant'],
    }),
    getRestaurantProfile: builder.query<any, string>({
      query: (id) => `/restaurants/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Restaurant', id }],
    }),
    createRestaurant: builder.mutation<any, any>({
      query: (data) => ({
        url: '/restaurants',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Restaurant'],
    }),
    updateRestaurantProfile: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/restaurants/${id}`,
        method: 'PATCH',
        body: data,
      }),
    }),
    updateOperatingHours: builder.mutation<any, { id: string; operatingHours: any }>({
      query: ({ id, operatingHours }) => ({
        url: `/restaurants/${id}/operating-hours`,
        method: 'PATCH',
        body: { operatingHours },
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Restaurant', id }, 'Restaurant'],
    }),
    updateDeliveryZones: builder.mutation<any, { id: string; deliveryZones: any }>({
      query: ({ id, deliveryZones }) => ({
        url: `/restaurants/${id}/delivery-zones`,
        method: 'PATCH',
        body: { deliveryZones },
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Restaurant', id }, 'Restaurant'],
    }),
    approveRestaurant: builder.mutation<any, { id: string; status: 'APPROVED' | 'REJECTED' }>({
      query: ({ id, status }) => ({
        url: `/restaurants/${id}/approve`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Restaurant', id }, 'Restaurant'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetRestaurantsQuery,
  useGetRestaurantProfileQuery,
  useCreateRestaurantMutation,
  useUpdateRestaurantProfileMutation,
  useUpdateOperatingHoursMutation,
  useUpdateDeliveryZonesMutation,
  useApproveRestaurantMutation,
} = restaurantsApi;
