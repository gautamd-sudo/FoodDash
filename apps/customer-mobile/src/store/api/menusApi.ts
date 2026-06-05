import { apiSlice } from './apiSlice';

export const menusApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMenuCategories: builder.query<any[], string>({
      query: (restaurantId) => `/menus/categories/restaurant/${restaurantId}`,
      providesTags: ['Menu'],
    }),
    getMenuItems: builder.query<any[], string>({
      query: (restaurantId) => `/menus/restaurant/${restaurantId}`,
      providesTags: ['Menu'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetMenuCategoriesQuery,
  useGetMenuItemsQuery,
} = menusApi;
