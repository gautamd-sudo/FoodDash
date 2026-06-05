import { apiSlice } from './apiSlice';

export interface Promotion {
  _id: string;
  code: string;
  title: string;
  description?: string;
  type: 'FIXED_AMOUNT' | 'PERCENTAGE' | 'FREE_DELIVERY';
  value: number;
  isActive: boolean;
  minOrderAmount?: number;
  maxDiscount?: number;
  expiryDate?: string;
  startDate?: string;
  totalUsageLimit?: number;
  currentUsageCount: number;
  perUserLimit?: number;
  restaurantId?: string;
}

export const promotionsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPromotions: builder.query<Promotion[], void>({
      query: () => '/promotions',
      providesTags: ['Promotion'],
    }),
    createPromotion: builder.mutation<Promotion, Partial<Promotion>>({
      query: (body) => ({
        url: '/promotions',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Promotion'],
    }),
    disablePromotion: builder.mutation<Promotion, string>({
      query: (id) => ({
        url: `/promotions/${id}/disable`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Promotion'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetPromotionsQuery,
  useCreatePromotionMutation,
  useDisablePromotionMutation,
} = promotionsApi;
