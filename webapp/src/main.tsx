import React from "react";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { UsersPage } from "./pages/UsersPage.tsx";
import ReactDOM from "react-dom/client";
import { VulnerabilitiesPage } from "./pages/VulnerabilitiesPage.tsx";
import { UserPage } from "./pages/UserPage.tsx";
import { ScanPage } from "./pages/ScanPage.tsx";
import { ThemeProvider } from "./components/theme-provider";
import { DashboardPage } from "./pages/DashboardPage.tsx";
import { Navigation } from "./components/navigation.tsx";
import { ScansPage } from "./pages/ScansPage.tsx";
import { ReportsPage } from "./pages/ReportsPage.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardPage />,
  },
  {
    path: "/users",
    element: <UsersPage />,
  },
  {
    path: "/users/:user_id",
    element: <UserPage />,
  },
  {
    path: "/scans/:scan_id",
    element: <ScanPage />,
  },
  {
    path: "/vulnerabilities",
    element: <VulnerabilitiesPage />,
  },
  {
    path: "/scans",
    element: <ScansPage />,
  },
  {
    path: "/report",
    element: <ReportsPage />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Navigation />
      <RouterProvider router={router} />
    </ThemeProvider>
  </React.StrictMode>,
);
