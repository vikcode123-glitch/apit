import { Outlet } from "react-router-dom";
import NavBar from "../organisms/NavBar";

export default function AppShell() {
  return (
    <>
      <NavBar />

      <main className="page-container">
        <Outlet />
      </main>
    </>
  );
}