import { apiSlice } from './apiSlice';

export const mediaApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    uploadSingle: builder.mutation<{ url: string }, { file: any; folder?: string }>({
      query: ({ file, folder }) => {
        const formData = new FormData();
        formData.append('file', file);
        if (folder) formData.append('folder', folder);
        
        return {
          url: '/media/upload',
          method: 'POST',
          body: formData,
        };
      },
    }),
    uploadMultiple: builder.mutation<{ urls: string[] }, { files: any[]; folder?: string }>({
      query: ({ files, folder }) => {
        const formData = new FormData();
        files.forEach(file => formData.append('files', file));
        if (folder) formData.append('folder', folder);

        return {
          url: '/media/upload-multiple',
          method: 'POST',
          body: formData,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useUploadSingleMutation,
  useUploadMultipleMutation,
} = mediaApi;
