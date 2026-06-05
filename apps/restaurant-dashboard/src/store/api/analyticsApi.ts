import { apiSlice } from './apiSlice';
import { RestaurantAnalytics } from '@fooddash/types';

export const analyticsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRestaurantAnalytics: builder.query<RestaurantAnalytics, void>({
      query: () => '/analytics/restaurant',
      providesTags: ['Restaurant'],
    }),
  }),
});

export const { useGetRestaurantAnalyticsQuery } = analyticsApi;
