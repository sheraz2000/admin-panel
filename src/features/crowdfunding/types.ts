export type CrowdfundingMetric = {
  id: string;
  title: string;
  value: string | number;
  helperText?: string;
};

export type CampaignHealthStatus = "healthy" | "warning" | "critical";

export type CampaignStatusCardItem = {
  id: string;
  title: string;
  description: string;
  status: CampaignHealthStatus;
  totalCampaigns: number;
  trendLabel: string;
};

export type CampaignApprovalItem = {
  id: string;
  campaignTitle: string;
  brandName: string;
  goalAmount: number;
  durationDays: number;
  category: string;
  submittedAt: string;
  priority: "low" | "medium" | "high";
};

export type CampaignActivityStatus =
  | "live"
  | "pending"
  | "review"
  | "completed"
  | "flagged";

export type CampaignActivityRow = {
  id: string;
  campaignTitle: string;
  brandName: string;
  goalAmount: number;
  amountRaised: number;
  backerCount: number;
  progressPercent: number;
  createdAt: string;
  status: CampaignActivityStatus;
};