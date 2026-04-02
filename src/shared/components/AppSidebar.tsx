import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";

import { adminModules } from "../../app/router/adminModules";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { cn } from "../lib/cn";
import Button from "./ui/Button";
import Modal from "./ui/Modal";

type SidebarNavProps = {
  collapsed: boolean;
  isBillingModalOpen: boolean;
  onBillingClick: () => void;
  onNavigate?: () => void;
  topAccessory?: ReactNode;
};

const hiddenSidebarModuleIds = new Set(["analytics", "settings"]);
const billingModuleId = "crowdfunding";

function SidebarNav({
  collapsed,
  isBillingModalOpen,
  onBillingClick,
  onNavigate,
  topAccessory,
}: SidebarNavProps) {
  const location = useLocation();
  const sidebarModules = adminModules.filter(
    (module) => !hiddenSidebarModuleIds.has(module.id),
  );

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#0b1220] text-white">
      <div
        className={cn(
          "flex h-20 items-center border-b border-white/10 px-4",
          collapsed ? "justify-center" : "justify-between",
        )}
      >
        <NavLink
          to="/admin/dashboard"
          onClick={onNavigate}
          data-hover="button"
          data-hover-tone="ghost"
          className="flex min-w-0 items-center gap-3"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-400 via-sky-500 to-blue-600 shadow-lg shadow-cyan-500/20">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-base font-semibold tracking-wide">
                Admin Panel
              </p>
              <p className="truncate text-xs text-white/55">
                Management dashboard
              </p>
            </div>
          )}
        </NavLink>
      </div>

      {topAccessory ? (
        <div
          className={cn(
            "px-3 py-3",
            collapsed ? "flex justify-center" : "flex justify-end",
          )}
        >
          {topAccessory}
        </div>
      ) : null}

      <div className="sidebar-scrollbar-hidden flex-1 overflow-y-auto overflow-x-hidden px-3 py-4">
        <div className="space-y-1">
          {sidebarModules.map((item) => {
            const Icon = item.icon;
            const active =
              location.pathname === item.href ||
              location.pathname.startsWith(`${item.href}/`);
            const sharedClassName = cn(
              "flex w-full items-center rounded-2xl text-left transition-colors duration-150",
              collapsed ? "justify-center px-3 py-3" : "gap-3 px-3 py-3",
              active
                ? "bg-white text-slate-900 shadow-sm"
                : "text-white/75 hover:bg-white/10 hover:text-white",
            );
            const content = (
              <>
                <Icon className="h-5 w-5 shrink-0" />

                {!collapsed && (
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <span className="truncate text-sm font-medium">
                      {item.label}
                    </span>

                    {item.navBadge ? (
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                          active
                            ? "bg-slate-100 text-slate-700"
                            : "bg-white/10 text-white/75",
                        )}
                      >
                        {item.navBadge}
                      </span>
                    ) : null}
                  </div>
                )}
              </>
            );

            if (item.id === billingModuleId) {
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={isBillingModalOpen}
                  onClick={() => {
                    onNavigate?.();
                    onBillingClick();
                  }}
                  data-hover="nav"
                  className={sharedClassName}
                >
                  {content}
                </button>
              );
            }

            return (
              <NavLink
                key={item.id}
                to={item.href}
                onClick={onNavigate}
                data-hover="nav"
                className={sharedClassName}
              >
                {content}
              </NavLink>
            );
          })}
        </div>
      </div>

      {!collapsed && (
        <div className="border-t border-white/10 p-4">
          <div
            data-hover="surface"
            className="rounded-3xl bg-white/5 p-4 backdrop-blur-sm"
          >
            <p className="text-sm font-semibold text-white">Quick Admin Note</p>
            <p className="mt-1 text-xs leading-5 text-white/60">
              Use this panel to manage users, commerce, reports, and platform
              settings.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AppSidebar() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const navigate = useNavigate();
  const billingModule = adminModules.find((module) => module.id === billingModuleId);

  const [collapsed, setCollapsed] = useState(false);
  const [billingModalOpen, setBillingModalOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const effectiveCollapsed = isDesktop ? collapsed : false;

  const sidebarWidthClass = useMemo(() => {
    if (!isDesktop) return "w-[290px]";
    return effectiveCollapsed ? "w-[88px]" : "w-[280px]";
  }, [effectiveCollapsed, isDesktop]);

  function handleOpenBillingModule() {
    if (!billingModule) {
      setBillingModalOpen(false);
      return;
    }

    navigate(billingModule.href);
    setBillingModalOpen(false);
    setMobileOpen(false);
  }

  return (
    <>
      {!isDesktop && (
        <button
          type="button"
          aria-label="Open sidebar"
          onClick={() => setMobileOpen(true)}
          data-hover="button"
          data-hover-tone="outline"
          className="fixed left-4 top-4 z-60 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      )}

      {isDesktop ? (
        <aside
          className={cn(
            "hidden h-full shrink-0 overflow-hidden border-r border-slate-200/70 bg-[#0b1220] transition-[width] duration-300 lg:block",
            sidebarWidthClass,
          )}
        >
          <SidebarNav
            collapsed={effectiveCollapsed}
            isBillingModalOpen={billingModalOpen}
            onBillingClick={() => setBillingModalOpen(true)}
            topAccessory={
              <button
                type="button"
                aria-label={effectiveCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                onClick={() => setCollapsed((prev) => !prev)}
                data-hover="button"
                data-hover-tone="ghost"
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                {effectiveCollapsed ? (
                  <ChevronRight className="h-3.5 w-3.5" />
                ) : (
                  <ChevronLeft className="h-3.5 w-3.5" />
                )}
              </button>
            }
          />
        </aside>
      ) : (
        <>
          <div
            className={cn(
              "fixed inset-0 z-70 bg-slate-950/50 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden",
              mobileOpen
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0",
            )}
            onClick={() => setMobileOpen(false)}
          />

          <aside
            className={cn(
              "fixed inset-y-0 left-0 z-80 h-screen overflow-hidden border-r border-white/10 bg-[#0b1220] shadow-2xl transition-transform duration-300 lg:hidden",
              sidebarWidthClass,
              mobileOpen ? "translate-x-0" : "-translate-x-full",
            )}
          >
            <div className="flex h-20 items-center justify-end border-b border-white/10 px-4">
              <button
                type="button"
                aria-label="Close sidebar"
                onClick={() => setMobileOpen(false)}
                data-hover="button"
                data-hover-tone="ghost"
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="h-[calc(100%-80px)]">
              <SidebarNav
                collapsed={false}
                isBillingModalOpen={billingModalOpen}
                onBillingClick={() => setBillingModalOpen(true)}
                onNavigate={() => setMobileOpen(false)}
              />
            </div>
          </aside>
        </>
      )}

      {billingModule ? (
        <Modal
          open={billingModalOpen}
          onClose={() => setBillingModalOpen(false)}
          title="Billing Overview"
          description="Review the current billing snapshot here, then open the full module when you need deeper funding and payment details."
          footer={
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                onClick={() => setBillingModalOpen(false)}
              >
                Close
              </Button>
              <Button onClick={handleOpenBillingModule}>Open module</Button>
            </div>
          }
        >
          <div className="space-y-4">
            <div className="rounded-[28px] bg-slate-950 p-5 text-white sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/60">
                Current cycle
              </p>
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-3xl font-semibold">$1,248.00</p>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-white/65">
                    Estimated total for the April 2026 cycle across subscriptions,
                    contribution fees, and payout adjustments.
                  </p>
                </div>

                <div
                  data-hover="surface"
                  className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
                    Next due date
                  </p>
                  <p className="mt-1 text-lg font-semibold">April 15, 2026</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div
                data-hover="surface"
                className="rounded-3xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-sm font-medium text-slate-500">
                  Active payment methods
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">3</p>
                <p className="mt-1 text-sm text-slate-500">
                  Two cards and one bank account available for charge capture.
                </p>
              </div>

              <div
                data-hover="surface"
                className="rounded-3xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-sm font-medium text-slate-500">
                  Open invoices
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">2</p>
                <p className="mt-1 text-sm text-slate-500">
                  One invoice is pending approval and one is scheduled this week.
                </p>
              </div>

              <div
                data-hover="surface"
                className="rounded-3xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-sm font-medium text-slate-500">
                  Auto-renewal
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">
                  Enabled
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Renewal and payout reconciliation are both running normally.
                </p>
              </div>
            </div>

            <div
              data-hover="surface"
              className="rounded-[28px] border border-slate-200 bg-white p-5"
            >
              <p className="text-sm font-semibold text-slate-900">
                Included in this quick view
              </p>
              <div className="mt-3 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                <div data-hover="surface" className="rounded-2xl bg-slate-50 px-4 py-3">
                  Upcoming invoice timing and payment readiness.
                </div>
                <div data-hover="surface" className="rounded-2xl bg-slate-50 px-4 py-3">
                  Saved payment methods and renewal status.
                </div>
                <div data-hover="surface" className="rounded-2xl bg-slate-50 px-4 py-3">
                  Funding-related fees and payout adjustment visibility.
                </div>
                <div data-hover="surface" className="rounded-2xl bg-slate-50 px-4 py-3">
                  A direct path into the full module for deeper review.
                </div>
              </div>
            </div>
          </div>
        </Modal>
      ) : null}
    </>
  );
}
