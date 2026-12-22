import {
  Outlet,
  Link
} from "react-router-dom";

import { useSelector } from "react-redux";

import type { RootState } from "../app/store";
import type { Role } from "../features/auth/authSlice";

interface RoleRouteProps {
  allowedRoles: Role[];
}

export default function RoleRoute({
  allowedRoles
}: RoleRouteProps) {
  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  if (!user) {
    return null;
  }

  if (!allowedRoles.includes(user.role)) {
    return (
      <div className="session-state">
        <h1>403</h1>

        <h2>Access denied</h2>

        <p>
          You do not have permission to
          access this page.
        </p>

        <Link to="/dashboard">
          Back to dashboard
        </Link>
      </div>
    );
  }

  return <Outlet />;
}