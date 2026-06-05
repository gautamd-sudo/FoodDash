import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RootState } from '../index';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/api', // Adjust in production
    prepareHeaders: async (headers, { getState }) => {
      // In mobile, token is in redux state (persisted) or AsyncStorage
      const token = (getState() as RootState).auth?.token;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['User', 'DriverProfile', 'Ratings', 'Order', 'Delivery', 'Location'],
  endpoints: () => ({}),
});
