import type {
  AdminMetric,
  AdminStatusCardItem,
  DashboardBreakdownDatum,
  DashboardInsight,
  DashboardPerformancePoint,
  DashboardTrafficPoint,
  DisputeSnapshotItem,
  ModerationSnapshotItem,
  PlatformHealthItem,
  RecentAdminActivityRow,
} from "../types";

export const adminMetrics: AdminMetric[] = [
  {
    id: "admin-metric-1",
    title: "Total Users",
    value: "12,480",
    helperText: "Fans, brands, and admins on the platform",
    changeLabel: "+8.4%",
    changeTone: "positive",
    chartColor: "#0f766e",
    series: [
      { label: "W1", value: 8800 },
      { label: "W2", value: 9420 },
      { label: "W3", value: 10160 },
      { label: "W4", value: 10810 },
      { label: "W5", value: 11220 },
      { label: "W6", value: 11840 },
      { label: "W7", value: 12480 },
    ],
  },
  {
    id: "admin-metric-2",
    title: "Live Campaigns",
    value: "612",
    helperText: "Currently active crowdfunding campaigns",
    changeLabel: "+4.1%",
    changeTone: "positive",
    chartColor: "#2563eb",
    series: [
      { label: "W1", value: 522 },
      { label: "W2", value: 548 },
      { label: "W3", value: 566 },
      { label: "W4", value: 580 },
      { label: "W5", value: 591 },
      { label: "W6", value: 603 },
      { label: "W7", value: 612 },
    ],
  },
  {
    id: "admin-metric-3",
    title: "Orders Processed",
    value: "42,318",
    helperText: "Tracked platform-wide commerce orders",
    changeLabel: "+12.7%",
    changeTone: "positive",
    chartColor: "#7c3aed",
    series: [
      { label: "W1", value: 28140 },
      { label: "W2", value: 30220 },
      { label: "W3", value: 33100 },
      { label: "W4", value: 35280 },
      { label: "W5", value: 38120 },
      { label: "W6", value: 40610 },
      { label: "W7", value: 42318 },
    ],
  },
  {
    id: "admin-metric-4",
    title: "Flagged Content",
    value: "94",
    helperText: "Items currently requiring moderation review",
    changeLabel: "-6.3%",
    changeTone: "negative",
    chartColor: "#dc2626",
    series: [
      { label: "W1", value: 132 },
      { label: "W2", value: 126 },
      { label: "W3", value: 118 },
      { label: "W4", value: 111 },
      { label: "W5", value: 106 },
      { label: "W6", value: 99 },
      { label: "W7", value: 94 },
    ],
  },
  {
    id: "admin-metric-5",
    title: "Refund / Disputes",
    value: "73",
    helperText: "Open refund and payment-related cases",
    changeLabel: "-2.1%",
    changeTone: "neutral",
    chartColor: "#f97316",
    series: [
      { label: "W1", value: 82 },
      { label: "W2", value: 85 },
      { label: "W3", value: 79 },
      { label: "W4", value: 77 },
      { label: "W5", value: 74 },
      { label: "W6", value: 75 },
      { label: "W7", value: 73 },
    ],
  },
  {
    id: "admin-metric-6",
    title: "Platform Uptime",
    value: "99.96%",
    helperText: "Recent infrastructure availability window",
    changeLabel: "+0.2%",
    changeTone: "positive",
    chartColor: "#0891b2",
    series: [
      { label: "W1", value: 99.78 },
      { label: "W2", value: 99.84 },
      { label: "W3", value: 99.81 },
      { label: "W4", value: 99.88 },
      { label: "W5", value: 99.9 },
      { label: "W6", value: 99.93 },
      { label: "W7", value: 99.96 },
    ],
  },
];

export const dashboardPerformanceSeries: DashboardPerformancePoint[] = [
  { label: "Apr 01", activeUsers: 2400, orders: 920, flaggedItems: 84 },
  { label: "Apr 04", activeUsers: 3680, orders: 1180, flaggedItems: 79 },
  { label: "Apr 07", activeUsers: 5210, orders: 1410, flaggedItems: 88 },
  { label: "Apr 10", activeUsers: 6120, orders: 1680, flaggedItems: 74 },
  { label: "Apr 13", activeUsers: 7840, orders: 2140, flaggedItems: 92 },
  { label: "Apr 16", activeUsers: 9020, orders: 2380, flaggedItems: 86 },
  { label: "Apr 19", activeUsers: 11620, orders: 2910, flaggedItems: 81 },
  { label: "Apr 22", activeUsers: 13840, orders: 3280, flaggedItems: 77 },
  { label: "Apr 25", activeUsers: 14920, orders: 3610, flaggedItems: 71 },
  { label: "Apr 28", activeUsers: 17180, orders: 4080, flaggedItems: 68 },
  { label: "Apr 30", activeUsers: 18840, orders: 4360, flaggedItems: 63 },
];

export const dashboardTrafficSeries: DashboardTrafficPoint[] = [
  { label: "Jan", users: 2100, campaigns: 1400, commerce: 1900, support: 1200 },
  { label: "Feb", users: 2600, campaigns: 1620, commerce: 2140, support: 1340 },
  { label: "Mar", users: 2380, campaigns: 1480, commerce: 2010, support: 1260 },
  { label: "Apr", users: 2940, campaigns: 1760, commerce: 2280, support: 1420 },
  { label: "May", users: 3250, campaigns: 1840, commerce: 2480, support: 1510 },
  { label: "Jun", users: 2720, campaigns: 1710, commerce: 2210, support: 1390 },
  { label: "Jul", users: 2860, campaigns: 1650, commerce: 2120, support: 1300 },
];

export const dashboardVisitorBreakdown: DashboardBreakdownDatum[] = [
  {
    id: "visitors-new",
    label: "New",
    value: 4200,
    color: "#3b82f6",
    helperText: "First-time visitors this month",
  },
  {
    id: "visitors-returning",
    label: "Returning",
    value: 3100,
    color: "#f59e0b",
    helperText: "Repeat sessions from active members",
  },
  {
    id: "visitors-reactivated",
    label: "Reactivated",
    value: 1200,
    color: "#14b8a6",
    helperText: "Members back after 30+ inactive days",
  },
  {
    id: "visitors-guest",
    label: "Guest",
    value: 2100,
    color: "#94a3b8",
    helperText: "Unsigned traffic browsing public surfaces",
  },
];

export const dashboardDeviceBreakdown: DashboardBreakdownDatum[] = [
  {
    id: "devices-mobile",
    label: "Mobile",
    value: 6200,
    color: "#8b5cf6",
    helperText: "iOS and Android app traffic",
  },
  {
    id: "devices-desktop",
    label: "Desktop",
    value: 4700,
    color: "#f97316",
    helperText: "Web visits from laptop and desktop screens",
  },
  {
    id: "devices-tablet",
    label: "Tablet",
    value: 1900,
    color: "#fb7185",
    helperText: "Tablet browsers and admin review stations",
  },
  {
    id: "devices-other",
    label: "Other",
    value: 600,
    color: "#cbd5e1",
    helperText: "Embedded, kiosk, and TV device traffic",
  },
];

export const dashboardInsight: DashboardInsight = {
  title: "Explore your platform data",
  description:
    "Use richer dashboard analytics to uncover performance trends, operational spikes, and module-level activity shifts before they turn into issues.",
  helperText: "Powered by live chart snapshots across users, commerce, moderation, and support.",
  actionLabel: "Get insights",
};

export const adminStatusCards: AdminStatusCardItem[] = [
  {
    id: "admin-status-1",
    title: "User & Access Management",
    description:
      "Monitor account approvals, suspensions, role distribution, and access health.",
    status: "healthy",
    totalCount: 12480,
    trendLabel: "User verification rate improved by 5.2%",
  },
  {
    id: "admin-status-2",
    title: "Campaign & Content Moderation",
    description:
      "Track pending campaign approvals, flagged social content, and moderation workload.",
    status: "warning",
    totalCount: 142,
    trendLabel: "Moderation queue increased by 14 items today",
  },
  {
    id: "admin-status-3",
    title: "Refunds & Disputes",
    description:
      "Review refund requests, disputes, chargebacks, and escalated financial cases.",
    status: "warning",
    totalCount: 73,
    trendLabel: "11 high-priority financial cases need review",
  },
  {
    id: "admin-status-4",
    title: "Platform Health",
    description:
      "Observe uptime, response quality, alerts, and overall operational health.",
    status: "healthy",
    totalCount: 6,
    trendLabel: "No critical outage in the last 7 days",
  },
];

export const moderationSnapshots: ModerationSnapshotItem[] = [
  {
    id: "MODS-1",
    title: "Campaign Approvals",
    category: "campaign",
    pendingCount: 48,
    priority: "high",
  },
  {
    id: "MODS-2",
    title: "Flagged Posts",
    category: "post",
    pendingCount: 19,
    priority: "medium",
  },
  {
    id: "MODS-3",
    title: "Story Reviews",
    category: "story",
    pendingCount: 11,
    priority: "medium",
  },
  {
    id: "MODS-4",
    title: "Reported Comments",
    category: "comment",
    pendingCount: 26,
    priority: "high",
  },
  {
    id: "MODS-5",
    title: "Reported Chats",
    category: "chat",
    pendingCount: 12,
    priority: "low",
  },
];

export const disputeSnapshots: DisputeSnapshotItem[] = [
  {
    id: "DISP-1",
    title: "Refund Requests",
    type: "refund",
    pendingCount: 28,
    amount: 8420,
    priority: "high",
  },
  {
    id: "DISP-2",
    title: "Payment Disputes",
    type: "payment",
    pendingCount: 19,
    amount: 12640,
    priority: "high",
  },
  {
    id: "DISP-3",
    title: "Chargebacks",
    type: "chargeback",
    pendingCount: 8,
    amount: 3920,
    priority: "medium",
  },
  {
    id: "DISP-4",
    title: "Escalated Support Cases",
    type: "support",
    pendingCount: 18,
    priority: "medium",
  },
];

export const platformHealthItems: PlatformHealthItem[] = [
  {
    id: "health-1",
    label: "API Response",
    status: "operational",
    value: "182 ms",
    helperText: "Average response latency",
  },
  {
    id: "health-2",
    label: "Server Load",
    status: "operational",
    value: "43%",
    helperText: "Current infrastructure utilization",
  },
  {
    id: "health-3",
    label: "Error Rate",
    status: "degraded",
    value: "0.8%",
    helperText: "Slightly elevated but within threshold",
  },
  {
    id: "health-4",
    label: "Background Jobs",
    status: "operational",
    value: "96%",
    helperText: "Jobs processed successfully",
  },
];

export const recentAdminActivities: RecentAdminActivityRow[] = [
  {
    id: "ADM-1001",
    actorName: "Admin Support",
    actionType: "campaign_approved",
    targetLabel: "EcoBottle Expansion",
    module: "campaigns",
    createdAt: "2026-04-02T08:10:00Z",
    status: "completed",
  },
  {
    id: "ADM-1002",
    actorName: "Moderation Team",
    actionType: "content_flagged",
    targetLabel: "Campaign teaser post",
    module: "social",
    createdAt: "2026-04-02T08:45:00Z",
    status: "flagged",
  },
  {
    id: "ADM-1003",
    actorName: "Finance Admin",
    actionType: "refund_requested",
    targetLabel: "Order #100248",
    module: "payments",
    createdAt: "2026-04-02T09:20:00Z",
    status: "pending",
  },
  {
    id: "ADM-1004",
    actorName: "Trust Team",
    actionType: "user_reviewed",
    targetLabel: "Nova Studio account review",
    module: "users",
    createdAt: "2026-04-02T10:05:00Z",
    status: "review",
  },
  {
    id: "ADM-1005",
    actorName: "Finance Admin",
    actionType: "dispute_resolved",
    targetLabel: "Payment dispute case #883",
    module: "payments",
    createdAt: "2026-04-02T10:40:00Z",
    status: "completed",
  },
  {
    id: "ADM-1006",
    actorName: "Ops Monitor",
    actionType: "system_alert",
    targetLabel: "Minor API latency alert",
    module: "platform",
    createdAt: "2026-04-02T11:15:00Z",
    status: "review",
  },
];
