export type AnalyticsSummaryCard = {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  helperText: string;
};

export type AudienceTrendDatum = {
  day: string;
  activeUsers: number;
  processedOrders: number;
};

export type TrafficSourceDatum = {
  name: string;
  share: number;
  sessions: string;
  color: string;
};

export type AnalyticsBreakdownDatum = {
  id: string;
  label: string;
  value: number;
  color: string;
  helperText?: string;
};

export type ChannelPerformanceDatum = {
  channel: string;
  delivered: number;
  engaged: number;
};

export type ModerationSlaDatum = {
  id: string;
  queue: string;
  withinSla: number;
  backlog: number;
  avgHandleTime: string;
};

export const analyticsSummaryCards: AnalyticsSummaryCard[] = [
  {
    id: "summary-1",
    label: "Active Sessions",
    value: "14.8k",
    delta: "+12.4%",
    trend: "up",
    helperText: "Compared with the previous 7-day window",
  },
  {
    id: "summary-2",
    label: "Gross Volume",
    value: "$184.2k",
    delta: "+8.1%",
    trend: "up",
    helperText: "Combined commerce and crowdfunding volume",
  },
  {
    id: "summary-3",
    label: "Moderation SLA",
    value: "92.6%",
    delta: "-1.3%",
    trend: "down",
    helperText: "Queues resolved inside the team target",
  },
  {
    id: "summary-4",
    label: "Notification CTR",
    value: "37.9%",
    delta: "+4.8%",
    trend: "up",
    helperText: "Across email, push, and in-app delivery",
  },
];

export const audienceTrendData: AudienceTrendDatum[] = [
  { day: "Mar 27", activeUsers: 9600, processedOrders: 680 },
  { day: "Mar 28", activeUsers: 10150, processedOrders: 745 },
  { day: "Mar 29", activeUsers: 10820, processedOrders: 792 },
  { day: "Mar 30", activeUsers: 11510, processedOrders: 860 },
  { day: "Mar 31", activeUsers: 12140, processedOrders: 915 },
  { day: "Apr 01", activeUsers: 13560, processedOrders: 978 },
  { day: "Apr 02", activeUsers: 14820, processedOrders: 1045 },
];

export const trafficSourceData: TrafficSourceDatum[] = [
  { name: "Search", share: 38, sessions: "5.6k", color: "#0f766e" },
  { name: "Social", share: 24, sessions: "3.5k", color: "#0ea5e9" },
  { name: "Direct", share: 21, sessions: "3.1k", color: "#f97316" },
  { name: "Paid Ads", share: 17, sessions: "2.5k", color: "#8b5cf6" },
];

export const deviceBreakdownData: AnalyticsBreakdownDatum[] = [
  {
    id: "device-mobile",
    label: "Mobile",
    value: 6200,
    color: "#8b5cf6",
    helperText: "Highest engagement from the native app",
  },
  {
    id: "device-desktop",
    label: "Desktop",
    value: 4700,
    color: "#f97316",
    helperText: "Strong buying intent from larger screens",
  },
  {
    id: "device-tablet",
    label: "Tablet",
    value: 1800,
    color: "#fb7185",
    helperText: "Creator and admin review sessions",
  },
  {
    id: "device-other",
    label: "Other",
    value: 900,
    color: "#e2e8f0",
    helperText: "TV, kiosk, and embedded browsers",
  },
];

export const channelPerformanceData: ChannelPerformanceDatum[] = [
  { channel: "Email", delivered: 9100, engaged: 3560 },
  { channel: "Push", delivered: 7200, engaged: 2845 },
  { channel: "In-App", delivered: 6100, engaged: 2480 },
  { channel: "SMS", delivered: 2900, engaged: 1015 },
];

export const moderationSlaData: ModerationSlaDatum[] = [
  {
    id: "sla-1",
    queue: "Campaign Approvals",
    withinSla: 94,
    backlog: 18,
    avgHandleTime: "24m",
  },
  {
    id: "sla-2",
    queue: "Flagged Social Posts",
    withinSla: 89,
    backlog: 26,
    avgHandleTime: "41m",
  },
  {
    id: "sla-3",
    queue: "Payment Disputes",
    withinSla: 84,
    backlog: 11,
    avgHandleTime: "58m",
  },
  {
    id: "sla-4",
    queue: "Support Escalations",
    withinSla: 96,
    backlog: 9,
    avgHandleTime: "19m",
  },
];
