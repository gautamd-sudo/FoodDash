import { apiSlice } from './apiSlice';

export const menuItemsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMenuItems: builder.query<any[], string>({
      query: (restaurantId) => `/menus/restaurant/${restaurantId}`,
      providesTags: ['Menu'],
    }),
    createMenuItem: builder.mutation<any, any>({
      query: (data) => ({
        url: '/menus',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Menu'],
    }),
    updateMenuItem: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/menus/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Menu'],
    }),
    deleteMenuItem: builder.mutation<any, string>({
      query: (id) => ({
        url: `/menus/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Menu'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetMenuItemsQuery,
  useCreateMenuItemMutation,
  useUpdateMenuItemMutation,
  useDeleteMenuItemMutation,
} = menuItemsApi;
