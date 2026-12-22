import { lazy, Suspense } from "react";
import ToastContainer from
  "./components/organisms/ToastContainer";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import AppShell from
  "./components/templates/AppShell";

const DashboardPage = lazy(
  () => import("./pages/DashboardPage")
);

const HealthPage = lazy(
  () => import("./pages/HealthPage")
);

const PlaceholderPage = lazy(
  () => import("./pages/PlaceholderPage")
);

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Suspense fallback={<p>Loading page...</p>}>
        <Routes>
          <Route element={<AppShell />}>
            <Route
              index
              element={
                <Navigate to="/dashboard" replace />
              }
            />

            <Route
              path="/dashboard"
              element={<DashboardPage />}
            />

            <Route
              path="/health"
              element={<HealthPage />}
            />

            <Route
              path="/inbox"
              element={
                <PlaceholderPage title="Inbox" />
              }
            />

            <Route
              path="/requests"
              element={
                <PlaceholderPage title="My Requests" />
              }
            />

            <Route
              path="/delegations"
              element={
                <PlaceholderPage title="Delegations" />
              }
            />

            <Route
              path="*"
              element={
                <PlaceholderPage title="Page not found" />
              }
            />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}