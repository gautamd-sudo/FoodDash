import { DeliveryAnalytics } from '@fooddash/types';
import { apiSlice } from './apiSlice';

export const analyticsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPlatformOverview: builder.query<any, void>({
      query: () => '/analytics/platform',
    }),
    getDeliveryAnalytics: builder.query<DeliveryAnalytics, void>({
      query: () => '/analytics/delivery',
    }),
    getOperationsOverview: builder.query<any, void>({
      query: () => '/analytics/operations',
    }),
  }),
});

export const { useGetPlatformOverviewQuery, useGetDeliveryAnalyticsQuery, useGetOperationsOverviewQuery } = analyticsApi;
