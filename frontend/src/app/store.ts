import {
  configureStore
} from "@reduxjs/toolkit";

import { api } from "../services/api";

import authReducer, {
  logout
} from "../features/auth/authSlice";

import {
  toastReducer,
  apiErrorMiddleware
} from "../middleware/apiErrorMiddleware";

import {
  createListenerMiddleware
} from "@reduxjs/toolkit";

import { tokenHelper } from "../utils/token";

const listenerMiddleware =
  createListenerMiddleware();

listenerMiddleware.startListening({
  actionCreator: logout,

  effect: (_, listenerApi) => {
    tokenHelper.remove();

    listenerApi.dispatch(
      api.util.resetApiState()
    );
  }
});

export const store = configureStore({
  reducer: {
    auth: authReducer,
    toast: toastReducer,
    [api.reducerPath]: api.reducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(listenerMiddleware.middleware)
      .concat(
        api.middleware,
        apiErrorMiddleware
      )
});

export type RootState =
  ReturnType<typeof store.getState>;

export type AppDispatch =
  typeof store.dispatch;