import {
  createSlice,
  isRejectedWithValue
} from "@reduxjs/toolkit";

import type {
  Middleware,
  PayloadAction
} from "@reduxjs/toolkit";

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

interface ToastState {
  items: Toast[];
}

const initialState: ToastState = {
  items: []
};

const toastSlice = createSlice({
  name: "toast",

  initialState,

  reducers: {
    addToast(
      state,
      action: PayloadAction<Toast>
    ) {
      state.items.push(action.payload);
    },

    removeToast(
      state,
      action: PayloadAction<string>
    ) {
      state.items = state.items.filter(
        (toast) => toast.id !== action.payload
      );
    }
  }
});

export const {
  addToast,
  removeToast
} = toastSlice.actions;

export const toastReducer = toastSlice.reducer;

export const apiErrorMiddleware: Middleware =
  (store) => (next) => (action) => {
    const result = next(action);

    if (
      isRejectedWithValue(action) &&
      action.type.startsWith("api/")
    ) {
      const error = action.payload as {
        status?: number | string;
        data?: {
          message?: string;
        };
      };

      const endpoint = (
        action.meta as {
          arg?: {
            endpointName?: string;
          };
        }
      ).arg?.endpointName;

      // Login and registration handle their
      // validation errors inside their forms.
      if (
        endpoint === "login" ||
        endpoint === "register"
      ) {
        return result;
      }

      let message =
        error.data?.message ||
        "Something went wrong. Please try again.";

      if (error.status === "FETCH_ERROR") {
        message = navigator.onLine
          ? "Could not connect to the server."
          : "You are offline. Check your connection.";
      }

      if (error.status === 503) {
        message = "Service temporarily unavailable.";
      }

      if (error.status === 401) {
        message = "Session expired or invalid.";
      }

      if (error.status === 403) {
        message =
          "You do not have permission for this action.";
      }

      const id = crypto.randomUUID();

      store.dispatch(
        addToast({
          id,
          message,
          type: "error"
        })
      );
    }

    return result;
  };