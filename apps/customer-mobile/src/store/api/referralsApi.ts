import { apiSlice } from './apiSlice';

export interface ReferralStats {
  referralCode: string;
  creditBalance: number;
  pendingCount: number;
  completedCount: number;
  totalEarned: number;
  history: Array<{
    id: string;
    friendName: string;
    status: string;
    reward: number;
    date: string;
  }>;
}

export const referralsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getReferralStats: builder.query<ReferralStats, void>({
      query: () => '/referrals/stats',
      providesTags: ['User'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetReferralStatsQuery,
} = referralsApi;
