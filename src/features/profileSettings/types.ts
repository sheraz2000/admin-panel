export type ProfileSettingsMetric = {
  id: string;
  title: string;
  value: string | number;
  helperText?: string;
};

export type ProfileHealthStatus = "healthy" | "warning" | "critical";

export type ProfileStatusCardItem = {
  id: string;
  title: string;
  description: string;
  status: ProfileHealthStatus;
  totalCount: number;
  trendLabel: string;
};

export type SupportRequestItem = {
  id: string;
  userName: string;
  issueTitle: string;
  category: "support" | "privacy" | "payments" | "account";
  priority: "low" | "medium" | "high";
  createdAt: string;
  status: "open" | "in_progress" | "resolved";
};

export type ProfileSettingsRowStatus =
  | "complete"
  | "incomplete"
  | "privacy_review"
  | "support_flagged"
  | "verified";

export type ProfileSettingsRow = {
  id: string;
  fullName: string;
  email: string;
  role: "fan" | "brand" | "admin";
  profileCompletion: number;
  privacyLevel: "public" | "private" | "custom";
  paymentMethods: number;
  contributionsCount: number;
  supportTickets: number;
  createdAt: string;
  status: ProfileSettingsRowStatus;
};