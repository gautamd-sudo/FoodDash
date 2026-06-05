import { apiSlice } from './apiSlice';

export interface RatingStats {
  averageScore: number;
  totalReviews: number;
  distribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

export interface Rating {
  _id: string;
  customerId: {
    _id: string;
    name: string;
    avatarUrl?: string;
  };
  orderId: string;
  targetType: string;
  targetId: string;
  score: number;
  comment?: string;
  createdAt: string;
}

export const ratingsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    submitRating: builder.mutation<Rating, { orderId: string, targetType: string, targetId: string, score: number, comment?: string }>({
      query: (data) => ({
        url: '/ratings',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Ratings'],
    }),
    getRatingsByTarget: builder.query<Rating[], string>({
      query: (targetId) => `/ratings/target/${targetId}`,
      providesTags: ['Ratings'],
    }),
    getRatingStats: builder.query<RatingStats, string>({
      query: (targetId) => `/ratings/stats/${targetId}`,
      providesTags: ['Ratings'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useSubmitRatingMutation,
  useGetRatingsByTargetQuery,
  useGetRatingStatsQuery,
} = ratingsApi;
