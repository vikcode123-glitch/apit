import {
  NavLink,
  useNavigate
} from "react-router-dom";

import {
  useDispatch,
  useSelector
} from "react-redux";

import type {
  RootState,
  AppDispatch
} from "../../app/store";

import type {
  Role
} from "../../features/auth/authSlice";

import {
  logout
} from "../../features/auth/authSlice";

const allRoles: Role[] = [
  "EMPLOYEE",
  "MANAGER",
  "HR",
  "ADMIN"
];

const approverRoles: Role[] = [
  "MANAGER",
  "HR",
  "ADMIN"
];

const navigation: {
  label: string;
  path: string;
  roles: Role[];
}[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    roles: allRoles
  },
  {
    label: "Inbox",
    path: "/inbox",
    roles: approverRoles
  },
  {
    label: "My Requests",
    path: "/my-requests",
    roles: allRoles
  },
  {
    label: "Delegations",
    path: "/delegations",
    roles: approverRoles
  },
  {
    label: "All Requests",
    path: "/all-requests",
    roles: ["HR", "ADMIN"]
  },
  {
    label: "Audit",
    path: "/audit",
    roles: ["HR", "ADMIN"]
  },
  {
    label: "Users",
    path: "/users",
    roles: ["ADMIN"]
  },
  {
    label: "Workflows",
    path: "/workflows",
    roles: ["ADMIN"]
  }
];

export default function NavBar() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  function handleLogout() {
    dispatch(logout());

    navigate("/login", {
      replace: true
    });
  }

  if (!user) {
    return null;
  }

  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <header className="navbar">

      <NavLink
        to="/dashboard"
        className="nav-brand"
      >
        <span className="auth-logo-mark">✓</span>
        ApproveIt
      </NavLink>

      <nav
        className="nav-links"
        aria-label="Main navigation"
      >
        {navigation
          .filter((item) =>
            item.roles.includes(user.role)
          )
          .map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "nav-link active"
                  : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}
      </nav>

      <div className="nav-profile">

        <span className="role-chip">
          {user.role}
        </span>

        <span
          className="nav-avatar"
          title={user.name}
          aria-label={user.name}
        >
          {initials}
        </span>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </header>
  );
}