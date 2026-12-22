import { api } from "../../services/api";

import type { ApiResponse } from "../../types/api";
import type { User } from "./authSlice";

interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  user: User;
  token: string;
}

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<
      ApiResponse<User>,
      RegisterRequest
    >({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body
      })
    }),

    login: builder.mutation<
      ApiResponse<LoginResponse>,
      LoginRequest
    >({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body
      })
    }),

    getMe: builder.query<
      ApiResponse<User>,
      void
    >({
      query: () => "/auth/me",
      providesTags: ["User"]
    })
  })
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useGetMeQuery
} = authApi;