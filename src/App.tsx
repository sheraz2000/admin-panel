import { Toaster } from "sonner";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import routes from "./app/router/routes";
import { AdminThemeProvider } from "./shared/theme/adminTheme";

const router = createBrowserRouter(routes);

export default function App() {
  return (
    <AdminThemeProvider>
      <RouterProvider router={router} />
      <Toaster closeButton position="top-right" richColors />
    </AdminThemeProvider>
  );
}
