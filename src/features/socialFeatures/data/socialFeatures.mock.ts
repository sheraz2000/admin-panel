import type {
  ModerationQueueItem,
  SocialActivityRow,
  SocialFeatureCardItem,
  SocialMetric,
} from "../types";

export const socialOverviewMetrics: SocialMetric[] = [
  {
    id: "social-metric-1",
    title: "Total Posts",
    value: "24,860",
    helperText: "Published across fan and brand accounts",
  },
  {
    id: "social-metric-2",
    title: "Stories Created",
    value: "8,420",
    helperText: "Short-form story content in the current period",
  },
  {
    id: "social-metric-3",
    title: "Active Group Chats",
    value: "1,245",
    helperText: "Campaign and product-based group spaces",
  },
  {
    id: "social-metric-4",
    title: "1:1 Chats",
    value: "15,908",
    helperText: "Private conversations between users",
  },
  {
    id: "social-metric-5",
    title: "Live Sessions",
    value: "126",
    helperText: "Brand live sessions and campaign updates",
  },
  {
    id: "social-metric-6",
    title: "Flagged Content",
    value: "94",
    helperText: "Items currently requiring moderation review",
  },
];

export const socialFeatureCards: SocialFeatureCardItem[] = [
  {
    id: "feature-1",
    title: "Posts & Stories",
    description:
      "Monitor overall publishing activity, story usage, and tagged content health.",
    status: "healthy",
    totalCount: 33280,
    trendLabel: "+12.4% from last week",
  },
  {
    id: "feature-2",
    title: "Feed & Discovery",
    description:
      "Track explore/feed content distribution and trending visibility.",
    status: "healthy",
    totalCount: 18240,
    trendLabel: "+8.1% engagement uplift",
  },
  {
    id: "feature-3",
    title: "Chat & Group Conversations",
    description:
      "Review direct chats, group spaces, muted/reported conversations, and attachments.",
    status: "warning",
    totalCount: 17153,
    trendLabel: "17 items awaiting moderation",
  },
  {
    id: "feature-4",
    title: "Live Streaming",
    description:
      "Observe live video session activity, follower alerts, and audience participation.",
    status: "healthy",
    totalCount: 126,
    trendLabel: "6 live sessions active now",
  },
];

export const moderationQueue: ModerationQueueItem[] = [
  {
    id: "MOD-3001",
    title: "Campaign teaser post flagged",
    category: "post",
    reportedBy: "Ava Thompson",
    reason: "Potential misleading promotion",
    createdAt: "2026-04-02T08:10:00Z",
    priority: "high",
  },
  {
    id: "MOD-3002",
    title: "Story content under review",
    category: "story",
    reportedBy: "Noah Williams",
    reason: "Inappropriate wording in story overlay",
    createdAt: "2026-04-02T08:55:00Z",
    priority: "medium",
  },
  {
    id: "MOD-3003",
    title: "Group chat reported",
    category: "group",
    reportedBy: "Sophia Clark",
    reason: "Spam links shared repeatedly",
    createdAt: "2026-04-02T09:30:00Z",
    priority: "high",
  },
  {
    id: "MOD-3004",
    title: "Comment review needed",
    category: "comment",
    reportedBy: "Ethan Brooks",
    reason: "Abusive language reported by multiple users",
    createdAt: "2026-04-02T10:05:00Z",
    priority: "high",
  },
];

export const socialActivityRows: SocialActivityRow[] = [
  {
    id: "SOC-4001",
    actorName: "Luxe Creations",
    actorType: "brand",
    activityType: "post_created",
    targetLabel: "New campaign launch post",
    engagementCount: 842,
    createdAt: "2026-04-02T08:20:00Z",
    status: "published",
  },
  {
    id: "SOC-4002",
    actorName: "Ava Thompson",
    actorType: "fan",
    activityType: "story_posted",
    targetLabel: "Tagged support story",
    engagementCount: 104,
    createdAt: "2026-04-02T09:05:00Z",
    status: "published",
  },
  {
    id: "SOC-4003",
    actorName: "Nova Studio",
    actorType: "brand",
    activityType: "live_started",
    targetLabel: "Behind-the-scenes live session",
    engagementCount: 1265,
    createdAt: "2026-04-02T09:25:00Z",
    status: "live",
  },
  {
    id: "SOC-4004",
    actorName: "Orbit Labs",
    actorType: "brand",
    activityType: "group_created",
    targetLabel: "Early backers discussion group",
    engagementCount: 73,
    createdAt: "2026-04-02T10:10:00Z",
    status: "review",
  },
  {
    id: "SOC-4005",
    actorName: "Noah Williams",
    actorType: "fan",
    activityType: "content_flagged",
    targetLabel: "Product chat thread report",
    engagementCount: 12,
    createdAt: "2026-04-02T10:35:00Z",
    status: "flagged",
  },
  {
    id: "SOC-4006",
    actorName: "Admin Support",
    actorType: "admin",
    activityType: "chat_started",
    targetLabel: "Support escalation room",
    engagementCount: 18,
    createdAt: "2026-04-02T11:10:00Z",
    status: "published",
  },
];