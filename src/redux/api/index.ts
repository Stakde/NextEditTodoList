import {
  BaseQueryFn,
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API,
});

const baseQueryExtented: BaseQueryFn = (args, api, extraOptions) => {
  const result = baseQuery(args, api, extraOptions);
  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryExtented,
  refetchOnFocus: true,
  refetchOnMountOrArgChange: true,
  tagTypes: ["todo"],
  endpoints: () => ({}),
});
