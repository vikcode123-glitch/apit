import {
  fetchBaseQuery
} from "@reduxjs/toolkit/query/react";

import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError
} from "@reduxjs/toolkit/query";

import { tokenHelper } from "../utils/token";
import { logout } from "../features/auth/authSlice";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL,

  prepareHeaders: (headers) => {
    const token = tokenHelper.get();

    if (token) {
      headers.set(
        "Authorization",
        `Bearer ${token}`
      );
    }

    headers.set("Accept", "application/json");

    return headers;
  }
});

export const baseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const tokenAtStart = tokenHelper.get();

  const result = await rawBaseQuery(
    args,
    api,
    extraOptions
  );

  const publicAuthEndpoints = [
    "login",
    "register"
  ];

  if (
    result.error?.status === 401 &&
    !publicAuthEndpoints.includes(api.endpoint) &&
    tokenAtStart &&
    tokenHelper.get() === tokenAtStart
  ) {
    tokenHelper.remove();

    api.dispatch(logout());
  }

  return result;
};