import { apiSlice } from './apiSlice';

export const menuCategoriesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<any[], string>({
      query: (restaurantId) => `/menus/categories/restaurant/${restaurantId}`,
      providesTags: ['Menu'],
    }),
    createCategory: builder.mutation<any, any>({
      query: (data) => ({
        url: '/menus/categories',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Menu'],
    }),
    updateCategory: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/menus/categories/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Menu'],
    }),
    sortCategories: builder.mutation<any, { categories: { id: string; sortOrder: number }[] }>({
      query: (data) => ({
        url: '/menus/categories/sort',
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Menu'],
    }),
    deleteCategory: builder.mutation<any, string>({
      query: (id) => ({
        url: `/menus/categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Menu'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useSortCategoriesMutation,
  useDeleteCategoryMutation,
} = menuCategoriesApi;
