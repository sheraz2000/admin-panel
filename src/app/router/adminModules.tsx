import {
  Suspense,
  lazy,
  type ComponentType,
  type ReactElement,
} from "react";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bell,
  Compass,
  LayoutDashboard,
  MessageSquare,
  Settings as SettingsIcon,
  ShieldCheck,
  ShoppingBag,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";

export type AdminModuleStatus = "ready" | "coming-soon";

export type AdminModuleDefinition = {
  id: string;
  label: string;
  path: string;
  href: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  status: AdminModuleStatus;
  navBadge?: string;
  element: ReactElement;
};

type CreateModuleInput = Omit<AdminModuleDefinition, "href">;

type LazyPageLoader = () => Promise<{ default: ComponentType }>;

const moduleFallback = (
  <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
    <p className="text-sm font-medium text-slate-500">Loading module...</p>
  </div>
);

function createLazyElement(loader: LazyPageLoader): ReactElement {
  const LazyPage = lazy(loader);

  return (
    <Suspense fallback={moduleFallback}>
      <LazyPage />
    </Suspense>
  );
}

function createModule(module: CreateModuleInput): AdminModuleDefinition {
  return {
    ...module,
    href: `/admin/${module.path}`,
  };
}

export const adminModules: AdminModuleDefinition[] = [
  createModule({
    id: "dashboard",
    label: "Dashboard",
    path: "dashboard",
    icon: LayoutDashboard,
    title: "Dashboard",
    subtitle: "Track platform performance and admin activity.",
    status: "ready",
    element: createLazyElement(
      () => import("../../features/adminDashboard/pages/AdminDashboardPage"),
    ),
  }),
  createModule({
    id: "users",
    label: "Users",
    path: "users",
    icon: Users,
    title: "Users",
    subtitle: "Manage registered users and their activity.",
    status: "ready",
    element: createLazyElement(
      () => import("../../features/userManagement/pages/UserManagementPage"),
    ),
  }),
  createModule({
    id: "auth-security",
    label: "Auth & Security",
    path: "auth-security",
    icon: ShieldCheck,
    title: "Authentication & Security",
    subtitle: "Manage authentication methods, security policies, and activity.",
    status: "ready",
    element: createLazyElement(
      () => import("../../features/authSecurity/pages/AuthSecurityPage"),
    ),
  }),
  createModule({
    id: "social-features",
    label: "Social Features",
    path: "social-features",
    icon: MessageSquare,
    title: "Social Features",
    subtitle: "Manage posts, chats, moderation, and community engagement.",
    status: "ready",
    element: createLazyElement(
      () => import("../../features/socialFeatures/pages/SocialFeaturesPage"),
    ),
  }),
  createModule({
    id: "feed-discovery",
    label: "Feed & Discovery",
    path: "feed-discovery",
    icon: Compass,
    title: "Feed & Discovery",
    subtitle:
      "Monitor feed ranking, explore distribution, search visibility, and discovery safety signals.",
    status: "ready",
    element: createLazyElement(
      () => import("../../features/feedDiscovery/pages/FeedDiscoveryPage"),
    ),
  }),
  createModule({
    id: "notifications",
    label: "Notifications",
    path: "notifications",
    icon: Bell,
    title: "Notifications",
    subtitle:
      "Monitor delivery health, preferences, queue stability, and engagement across notification channels.",
    status: "ready",
    element: createLazyElement(
      () => import("../../features/notifications/pages/NotificationsPage"),
    ),
  }),
  createModule({
    id: "crowdfunding",
    label: "Crowdfunding",
    path: "crowdfunding",
    icon: Wallet,
    title: "Crowdfunding",
    subtitle:
      "Manage campaign approvals, funding activity, and overall campaign performance.",
    status: "ready",
    element: createLazyElement(
      () => import("../../features/crowdfunding/pages/CrowdfundingPage"),
    ),
  }),
  createModule({
    id: "e-commerce",
    label: "E-Commerce",
    path: "e-commerce",
    icon: ShoppingBag,
    title: "E-Commerce",
    subtitle:
      "Manage product listings, stock visibility, order flow, and revenue activity.",
    status: "ready",
    element: createLazyElement(
      () => import("../../features/eCommerce/pages/ECommercePage"),
    ),
  }),
  createModule({
    id: "profile-settings",
    label: "Profile & Settings",
    path: "profile-settings",
    icon: UserCog,
    title: "Profile & Settings",
    subtitle:
      "Manage profile completeness, privacy controls, payment setup, and support activity.",
    status: "ready",
    element: createLazyElement(
      () => import("../../features/profileSettings/pages/ProfileSettingsPage"),
    ),
  }),
  createModule({
    id: "analytics",
    label: "Analytics",
    path: "analytics",
    icon: BarChart3,
    title: "Analytics",
    subtitle: "Track reports and insights across the admin panel.",
    status: "ready",
    element: createLazyElement(() => import("../pages/AnalyticsPage")),
  }),
  createModule({
    id: "settings",
    label: "Settings",
    path: "settings",
    icon: SettingsIcon,
    title: "Settings",
    subtitle: "Manage admin settings and platform preferences.",
    status: "ready",
    element: createLazyElement(() => import("../pages/SettingsPage")),
  }),
];

export const defaultAdminModule = adminModules[0]!;

export function findAdminModuleByPathname(pathname: string) {
  return adminModules.find(
    (module) =>
      pathname === module.href || pathname.startsWith(`${module.href}/`),
  );
}
