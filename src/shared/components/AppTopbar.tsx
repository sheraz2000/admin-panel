import { useState, type KeyboardEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search, UserCircle2 } from "lucide-react";
import { toast } from "sonner";

import {
  adminModules,
  defaultAdminModule,
  findAdminModuleByPathname,
} from "../../app/router/adminModules";
import { notificationActivityRows } from "../../features/notifications/data/notifications.mock";
import NotificationBell from "./NotificationBell";
import ThemeColorPicker from "./ThemeColorPicker";

function findMatchingModule(query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return null;
  }

  return (
    adminModules.find((module) =>
      [module.label, module.title, module.subtitle, module.path].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
      ),
    ) ?? null
  );
}

export default function AppTopbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const currentModule =
    findAdminModuleByPathname(location.pathname) ?? defaultAdminModule;

  function openModule(href: string, label: string, description: string) {
    if (
      location.pathname === href ||
      location.pathname.startsWith(`${href}/`)
    ) {
      toast(`${label} is already open`, {
        description,
      });
      return;
    }

    navigate(href);
    setMobileSearchOpen(false);
    setSearchValue("");

    toast.success(`Opened ${label}`, {
      description,
    });
  }

  function handleSearchSubmit() {
    const matchedModule = findMatchingModule(searchValue);

    if (!matchedModule) {
      toast.error("No module found", {
        description:
          "Try searching for Dashboard, Users, Notifications, Analytics, or Settings.",
      });
      return;
    }

    openModule(matchedModule.href, matchedModule.label, matchedModule.subtitle);
  }

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") {
      return;
    }

    event.preventDefault();
    handleSearchSubmit();
  }

  function handleMobileSearchClick() {
    if (!mobileSearchOpen) {
      setMobileSearchOpen(true);
      return;
    }

    if (searchValue.trim()) {
      handleSearchSubmit();
      return;
    }

    setMobileSearchOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-slate-50/95 backdrop-blur-xl">
      <div className="flex flex-col gap-3 px-4 py-4 pt-16 sm:px-6 lg:px-8 lg:pt-4">
        <div className="flex w-full flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="truncate text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
              {currentModule.label}
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:gap-3 lg:w-auto lg:justify-end">
            <label
              data-hover="field"
              className="group hidden min-w-[220px] max-w-[340px] flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-slate-300 focus-within:shadow md:flex lg:w-[320px]"
            >
              <Search className="h-4 w-4 text-slate-400 transition group-focus-within:text-slate-600" />
              <input
                type="text"
                placeholder="Search..."
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                onKeyDown={handleSearchKeyDown}
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </label>

            <button
              type="button"
              aria-label={mobileSearchOpen ? "Run search" : "Open search"}
              onClick={handleMobileSearchClick}
              data-hover="button"
              data-hover-tone="outline"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:text-slate-900 md:hidden"
            >
              <Search className="h-5 w-5" />
            </button>

            <ThemeColorPicker />

            <NotificationBell
              items={notificationActivityRows}
              onViewAll={() =>
                openModule(
                  "/admin/notifications",
                  "Notifications",
                  "Review queue health and recent delivery activity.",
                )
              }
            />

            <button
              type="button"
              onClick={() =>
                openModule(
                  "/admin/profile-settings",
                  "Profile & Settings",
                  "Manage profile completeness, privacy controls, and support requests.",
                )
              }
              data-hover="button"
              data-hover-tone="outline"
              className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition hover:border-slate-300"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                <UserCircle2 className="h-5 w-5" />
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-slate-900">Admin</p>
                <p className="text-xs text-slate-500">Super Admin</p>
              </div>
            </button>
          </div>
        </div>

        {mobileSearchOpen ? (
          <label
            data-hover="field"
            className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-slate-300 focus-within:shadow md:hidden"
          >
            <Search className="h-4 w-4 text-slate-400 transition group-focus-within:text-slate-600" />
            <input
              autoFocus
              type="text"
              placeholder="Search modules..."
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        ) : null}
      </div>
    </header>
  );
}
