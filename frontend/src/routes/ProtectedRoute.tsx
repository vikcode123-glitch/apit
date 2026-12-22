import { useEffect } from "react";

import {
  Navigate,
  Outlet
} from "react-router-dom";

import {
  useDispatch,
  useSelector
} from "react-redux";

import type {
  RootState,
  AppDispatch
} from "../app/store";

import {
  useGetMeQuery
} from "../features/auth/authApi";

import {
  setUser
} from "../features/auth/authSlice";

export default function ProtectedRoute() {
  const dispatch = useDispatch<AppDispatch>();

  const { token, user } = useSelector(
    (state: RootState) => state.auth
  );

  const {
    data,
    isLoading,
    isError,
    refetch
  } = useGetMeQuery(undefined, {
    skip: !token,
    refetchOnMountOrArgChange: true
  });

  useEffect(() => {
    if (data?.data) {
      dispatch(setUser(data.data));
    }
  }, [data, dispatch]);

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (isError) {
    return (
      <div className="session-state">
        <h2>Could not verify your session</h2>

        <p>
          Check your connection and try again.
        </p>

        <button onClick={() => refetch()}>
          Try again
        </button>
      </div>
    );
  }

  if (isLoading || !user) {
    return (
      <div
        className="session-state"
        role="status"
      >
        <span
          className="auth-spinner"
          aria-hidden="true"
        />

        Checking your session...
      </div>
    );
  }

  return <Outlet />;
}