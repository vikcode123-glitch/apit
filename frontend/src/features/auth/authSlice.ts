import { createSlice } from "@reduxjs/toolkit";

import type {
  PayloadAction
} from "@reduxjs/toolkit";

import { tokenHelper } from "../../utils/token";

export type Role =
  | "EMPLOYEE"
  | "MANAGER"
  | "HR"
  | "ADMIN";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  reportingManager: string | null;
  isActive: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
}

const initialState: AuthState = {
  user: null,
  token: tokenHelper.get()
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setCredentials(
      state,
      action: PayloadAction<{
        user: User;
        token: string;
      }>
    ) {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },

    setUser(
      state,
      action: PayloadAction<User>
    ) {
      state.user = action.payload;
    },

    logout(state) {
      state.user = null;
      state.token = null;
    }
  }
});

export const {
  setCredentials,
  setUser,
  logout
} = authSlice.actions;

export default authSlice.reducer;