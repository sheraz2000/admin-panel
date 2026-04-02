import { Outlet } from "react-router-dom";

import AppSidebar from "../../shared/components/AppSidebar";
import AppTopbar from "../../shared/components/AppTopbar";

export default function AdminDashboardLayout() {
  return (
    <div className="admin-panel h-dvh overflow-hidden bg-slate-50 text-slate-900">
      <div className="flex h-full">
        <AppSidebar />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
            <AppTopbar />

            <main className="px-4 pb-4 pt-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
              <div className="mx-auto w-full max-w-[1600px]">
                <Outlet />
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
