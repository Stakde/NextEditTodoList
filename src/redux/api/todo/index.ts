import build from "next/dist/build";
import { api as index } from "..";

const api = index.injectEndpoints({
  endpoints: (build) => ({
    getTodo: build.query<TODO.GetTodoResponse, TODO.GetTodoRequest>({
      query: () => ({
        url: process.env.NEXT_PUBLIC_API,
        method: "GET",
      }),
      providesTags: ["todo"],
    }),
    addTodo: build.mutation<TODO.AddTodoResponse, TODO.AddTodoRequest>({
      query: (data) => ({
        url: process.env.NEXT_PUBLIC_API,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["todo"],
    }),
    deleteTodo: build.mutation<TODO.DeleteTodoResponse, TODO.DeleteTodoRequest>(
      {
        query: (_id) => ({
          url: `/${_id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["todo"],
      }
    ),
    editTodo: build.mutation<TODO.EditTodoResponse, TODO.EditTodoRequest>({
      query: ({ _id, newData }) => ({
        url: `/${_id}`,
        method: "PATCH",
        body: newData,
      }),
      invalidatesTags: ["todo"],
    }),
  }),
});

export const {
  useGetTodoQuery,
  useAddTodoMutation,
  useDeleteTodoMutation,
  useEditTodoMutation,
} = api;
