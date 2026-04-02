export type NotificationMetric = {
  id: string;
  title: string;
  value: string | number;
  helperText?: string;
};

export type NotificationHealthStatus = "healthy" | "warning" | "critical";

export type NotificationStatusCardItem = {
  id: string;
  title: string;
  description: string;
  status: NotificationHealthStatus;
  totalCount: number;
  trendLabel: string;
};

export type NotificationChannel = "push" | "in_app" | "email";

export type NotificationCategory =
  | "social"
  | "campaign"
  | "commerce"
  | "chat"
  | "live"
  | "loyalty";

export type NotificationQueueStatus = "queued" | "failed";

export type NotificationQueueJob = {
  id: string;
  title: string;
  channel: NotificationChannel;
  category: NotificationCategory;
  audienceLabel: string;
  recipientsCount: number;
  queuedAt: string;
  status: NotificationQueueStatus;
  priority: "low" | "medium" | "high";
};

export type NotificationActivityStatus =
  | "delivered"
  | "queued"
  | "failed"
  | "muted";

export type NotificationActivityRow = {
  id: string;
  title: string;
  audienceLabel: string;
  category: NotificationCategory;
  channel: NotificationChannel;
  recipientsCount: number;
  openRate?: number;
  createdAt: string;
  status: NotificationActivityStatus;
};
