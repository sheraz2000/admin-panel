import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";

import AdminDashboardLayout from "../layouts/AdminDashboardLayout";
import { adminModules, defaultAdminModule } from "./adminModules";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to={defaultAdminModule.href} replace />,
  },
  {
    path: "/admin",
    element: <AdminDashboardLayout />,
    children: [
      {
        index: true,
        element: <Navigate to={defaultAdminModule.href} replace />,
      },
      ...adminModules.map((module) => ({
        path: module.path,
        element: module.element,
      })),
      {
        path: "*",
        element: <Navigate to={defaultAdminModule.href} replace />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to={defaultAdminModule.href} replace />,
  },
];

export default routes;
