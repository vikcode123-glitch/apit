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
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import RoleRoute from "./routes/RoleRoute";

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

          <Route element={<PublicRoute />}>

            <Route
              path="/login"
              element={<LoginPage />}
            />

            <Route
              path="/register"
              element={<RegisterPage />}
            />

          </Route>

          <Route element={<ProtectedRoute />}>

            <Route element={<AppShell />}>

              <Route
                path="/dashboard"
                element={<DashboardPage />}
              />

              {/* <Route
                path="/my-requests"
                element={<MyRequestsPage />}
              /> */}

              <Route
                element={
                  <RoleRoute
                    allowedRoles={[
                      "MANAGER",
                      "HR",
                      "ADMIN"
                    ]}
                  />
                }
              >

                {/* <Route
                  path="/inbox"
                  element={<InboxPage />}
                /> */}

                {/* <Route
                  path="/delegations"
                  element={<DelegationsPage />}
                /> */}

              </Route>

              <Route
                element={
                  <RoleRoute
                    allowedRoles={["HR", "ADMIN"]}
                  />
                }
              >

                {/* <Route
                  path="/all-requests"
                  element={<AllRequestsPage />}
                /> */}

                {/* <Route
                  path="/audit"
                  element={<AuditPage />}
                /> */}

              </Route>

              <Route
                element={
                  <RoleRoute
                    allowedRoles={["ADMIN"]}
                  />
                }
              >

                {/* <Route
                  path="/users"
                  element={<UsersPage />}
                /> */}

                {/* <Route
                  path="/workflows"
                  element={<WorkflowsPage />}
                /> */}

              </Route>

            </Route>

          </Route>

          <Route
            path="/"
            element={
              <Navigate to="/dashboard" replace />
            }
          />

          <Route
            path="/health"
            element={<HealthPage />}
          />

          {/* <Route
            path="*"
            element={<NotFoundPage />}
          /> */}

        </Routes>

      </Suspense>

    </BrowserRouter>
    // <BrowserRouter>
    //   <ToastContainer />
    //   <Suspense fallback={<p>Loading page...</p>}>
    //     <Routes>
    //       <Route element={<AppShell />}>
    //         <Route
    //           index
    //           element={
    //             <Navigate to="/dashboard" replace />
    //           }
    //         />

    //         <Route
    //           path="/dashboard"
    //           element={<DashboardPage />}
    //         />

    //         <Route
    //           path="/health"
    //           element={<HealthPage />}
    //         />

    //         <Route
    //           path="/inbox"
    //           element={
    //             <PlaceholderPage title="Inbox" />
    //           }
    //         />

    //         <Route
    //           path="/requests"
    //           element={
    //             <PlaceholderPage title="My Requests" />
    //           }
    //         />

    //         <Route
    //           path="/delegations"
    //           element={
    //             <PlaceholderPage title="Delegations" />
    //           }
    //         />

    //         <Route
    //           path="*"
    //           element={
    //             <PlaceholderPage title="Page not found" />
    //           }
    //         />
    //       </Route>
    //     </Routes>
    //   </Suspense>
    // </BrowserRouter>
  );
}