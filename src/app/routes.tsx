import { createBrowserRouter } from "react-router";
import { LoginPage } from "@/app/pages/LoginPage";
import { DashboardPage } from "@/app/pages/DashboardPage";
import { UsersPage } from "@/app/pages/UsersPage";
import { UserDetailsPage } from "@/app/pages/UserDetailsPage";
import { ReportsPage } from "@/app/pages/ReportsPage";
import { ReportDetailsPage } from "@/app/pages/ReportDetailsPage";
import { PlatformPage } from "@/app/pages/PlatformPage";
import { LogsPage } from "@/app/pages/LogsPage";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/",
    Component: DashboardPage,
  },
  {
    path: "/users",
    Component: UsersPage,
  },
  {
    path: "/users/:userId",
    Component: UserDetailsPage,
  },
  {
    path: "/reports",
    Component: ReportsPage,
  },
  {
    path: "/reports/:reportId",
    Component: ReportDetailsPage,
  },
  {
    path: "/platform",
    Component: PlatformPage,
  },
  {
    path: "/logs",
    Component: LogsPage,
  },
]);
