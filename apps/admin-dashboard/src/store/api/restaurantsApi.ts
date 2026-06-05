import { apiSlice } from './apiSlice';
import { Restaurant } from '@fooddash/types';

export const restaurantsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRestaurants: builder.query<any[], void>({
      query: () => '/restaurants',
      providesTags: ['Restaurant'],
    }),
    getRestaurant: builder.query<any, string>({
      query: (id) => `/restaurants/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Restaurant', id }],
    }),
    createRestaurant: builder.mutation<Restaurant, Partial<Restaurant>>({
      query: (restaurant) => ({
        url: '/restaurants',
        method: 'POST',
        body: restaurant,
      }),
      invalidatesTags: ['Restaurant'],
    }),
    updateRestaurant: builder.mutation<Restaurant, { id: string; data: Partial<Restaurant> }>({
      query: ({ id, data }) => ({
        url: `/restaurants/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Restaurant', id }, 'Restaurant'],
    }),
    updateRestaurantStatus: builder.mutation<Restaurant, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/restaurants/${id}/status`,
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
  useGetRestaurantQuery,
  useCreateRestaurantMutation,
  useUpdateRestaurantMutation,
  useUpdateRestaurantStatusMutation,
} = restaurantsApi;
