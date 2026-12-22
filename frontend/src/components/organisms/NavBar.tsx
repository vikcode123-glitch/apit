import { NavLink } from "react-router-dom";

const links = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Inbox", path: "/inbox" },
  { label: "My Requests", path: "/requests" },
  { label: "Delegations", path: "/delegations" },
  { label: "Health", path: "/health" }
];

export default function NavBar() {
  return (
    <header className="navbar">
      <NavLink to="/dashboard" className="brand">
        <span className="brand-icon">✓</span>
        ApproveIt
      </NavLink>

      <nav aria-label="Main navigation">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}