import { apiSlice } from './apiSlice';

export const supportApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTickets: builder.query<{ data: any[]; total: number; page: number; pages: number }, { page?: number; limit?: number; status?: string; category?: string }>({
      query: (params) => {
        let qs = '';
        if (params) {
          const paramsList = [];
          if (params.page) paramsList.push(`page=${params.page}`);
          if (params.limit) paramsList.push(`limit=${params.limit}`);
          if (params.status) paramsList.push(`status=${params.status}`);
          if (params.category) paramsList.push(`category=${params.category}`);
          if (paramsList.length > 0) qs = `?${paramsList.join('&')}`;
        }
        return `/support/tickets${qs}`;
      },
      providesTags: ['SupportTicket'],
    }),
    getTicket: builder.query<any, string>({
      query: (id) => `/support/tickets/${id}`,
      providesTags: (result, error, id) => [{ type: 'SupportTicket', id }],
    }),
    getTicketMessages: builder.query<any[], string>({
      query: (id) => `/support/tickets/${id}/messages`,
      providesTags: (result, error, id) => [{ type: 'SupportMessage', id }],
    }),
    createTicket: builder.mutation<any, { subject: string; description: string; category: string; priority?: string; orderId?: string }>({
      query: (body) => ({
        url: '/support/tickets',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['SupportTicket'],
    }),
    addTicketMessage: builder.mutation<any, { id: string; content: string; attachments?: string[] }>({
      query: ({ id, ...body }) => ({
        url: `/support/tickets/${id}/messages`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'SupportMessage', id }, { type: 'SupportTicket', id }],
    }),
  }),
});

export const {
  useGetTicketsQuery,
  useGetTicketQuery,
  useGetTicketMessagesQuery,
  useCreateTicketMutation,
  useAddTicketMessageMutation,
} = supportApi;
