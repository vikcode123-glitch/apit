import {
  createApi
} from "@reduxjs/toolkit/query/react";

import { baseQuery } from "./baseQuery";

interface HealthResponse {
  status: "UP" | "DOWN";
  server: "UP" | "DOWN";
  database: "UP" | "DOWN";
  timestamp: string;
}

export const api = createApi({
  reducerPath: "api",

  baseQuery,

  tagTypes: [
    "User",
    "Request",
    "Workflow",
    "Notification",
    "Delegation",
    "Audit"
  ],

  endpoints: (builder) => ({
    getHealth: builder.query<HealthResponse, void>({
      query: () => "/health"
    })
  })
});

export const { useGetHealthQuery } = api;