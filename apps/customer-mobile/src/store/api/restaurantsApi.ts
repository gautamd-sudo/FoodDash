import { apiSlice } from './apiSlice';

export const restaurantsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRestaurants: builder.query<any[], void>({
      query: () => '/restaurants',
      providesTags: ['Restaurant'],
    }),
    getRestaurantById: builder.query<any, string>({
      query: (id) => `/restaurants/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Restaurant', id }],
    }),
    searchGlobal: builder.query<any, { query: string; limit?: number }>({
      query: (params) => {
        const queryStr = new URLSearchParams();
        if (params.query) queryStr.append('query', params.query);
        if (params.limit) queryStr.append('limit', params.limit.toString());
        return `/search?${queryStr.toString()}`;
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetRestaurantsQuery,
  useGetRestaurantByIdQuery,
  useSearchGlobalQuery,
} = restaurantsApi;
