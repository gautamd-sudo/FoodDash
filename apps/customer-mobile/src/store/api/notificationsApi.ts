import { apiSlice } from './apiSlice';
import { Notification } from '@fooddash/types';

export const notificationsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<{ items: Notification[]; total: number; unreadCount: number; page: number; totalPages: number }, { page: number; limit: number }>({
      query: ({ page, limit }) => `/notifications?page=${page}&limit=${limit}`,
      providesTags: ['Notification'],
    }),
    markNotificationRead: builder.mutation<Notification, string>({
      query: (id) => ({
        url: `/notifications/${id}/read`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Notification'],
    }),
    markAllNotificationsRead: builder.mutation<{ modifiedCount: number }, void>({
      query: () => ({
        url: `/notifications/read-all`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Notification'],
    }),
  }),
});

export const { useGetNotificationsQuery, useMarkNotificationReadMutation, useMarkAllNotificationsReadMutation } = notificationsApi;

