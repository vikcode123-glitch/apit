import {
  Navigate,
  Outlet
} from "react-router-dom";

import { useSelector } from "react-redux";

import type { RootState } from "../app/store";

export default function PublicRoute() {
  const token = useSelector(
    (state: RootState) => state.auth.token
  );

  if (token) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  return <Outlet />;
}