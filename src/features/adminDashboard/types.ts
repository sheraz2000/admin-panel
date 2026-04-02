export type AdminMetric = {
  id: string;
  title: string;
  value: string | number;
  helperText?: string;
  changeLabel?: string;
  changeTone?: "positive" | "negative" | "neutral";
  series?: AdminMetricPoint[];
  chartColor?: string;
};

export type AdminMetricPoint = {
  label: string;
  value: number;
};

export type AdminStatusLevel = "healthy" | "warning" | "critical";

export type AdminStatusCardItem = {
  id: string;
  title: string;
  description: string;
  status: AdminStatusLevel;
  totalCount: number;
  trendLabel: string;
};

export type ModerationSnapshotItem = {
  id: string;
  title: string;
  category: "campaign" | "post" | "story" | "comment" | "chat";
  pendingCount: number;
  priority: "low" | "medium" | "high";
};

export type DisputeSnapshotItem = {
  id: string;
  title: string;
  type: "refund" | "payment" | "chargeback" | "support";
  pendingCount: number;
  amount?: number;
  priority: "low" | "medium" | "high";
};

export type PlatformHealthItem = {
  id: string;
  label: string;
  status: "operational" | "degraded" | "down";
  value: string;
  helperText?: string;
};

export type DashboardPerformancePoint = {
  label: string;
  activeUsers: number;
  orders: number;
  flaggedItems: number;
};

export type DashboardTrafficPoint = {
  label: string;
  users: number;
  campaigns: number;
  commerce: number;
  support: number;
};

export type DashboardBreakdownDatum = {
  id: string;
  label: string;
  value: number;
  color: string;
  helperText?: string;
};

export type DashboardInsight = {
  title: string;
  description: string;
  helperText: string;
  actionLabel: string;
};

export type RecentAdminActivityStatus =
  | "completed"
  | "review"
  | "pending"
  | "flagged";

export type RecentAdminActivityRow = {
  id: string;
  actorName: string;
  actionType:
    | "user_reviewed"
    | "campaign_approved"
    | "content_flagged"
    | "refund_requested"
    | "dispute_resolved"
    | "system_alert";
  targetLabel: string;
  module:
    | "users"
    | "campaigns"
    | "social"
    | "payments"
    | "platform";
  createdAt: string;
  status: RecentAdminActivityStatus;
};
