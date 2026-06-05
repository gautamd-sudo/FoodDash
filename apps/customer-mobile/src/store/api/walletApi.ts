import { apiSlice } from './apiSlice';

export const walletApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getWalletBalance: builder.query<{ balance: number }, void>({
      query: () => '/wallet/balance',
      providesTags: ['Wallet'],
    }),
    getWalletTransactions: builder.query<{ items: any[]; total: number; page: number; totalPages: number }, { page: number; limit: number }>({
      query: ({ page, limit }) => `/wallet/transactions?page=${page}&limit=${limit}`,
      providesTags: ['Wallet'],
    }),
  }),
});

export const { useGetWalletBalanceQuery, useGetWalletTransactionsQuery } = walletApi;
