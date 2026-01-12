import { baseApi } from "./baseApi"

export type Post = {
  userId: number
  id: number
  title: string
  body: string
}

export const postsApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getPosts: builder.query<Post[], undefined>({
      query: () => "/posts",
      providesTags: ["Post"],
    }),
    getPostById: builder.query<Post, number>({
      query: id => `/posts/${String(id)}`,
      providesTags: (_result, _error, id) => [{ type: "Post", id }],
    }),
  }),
  overrideExisting: false,
})

export const { useGetPostsQuery, useGetPostByIdQuery } = postsApi
