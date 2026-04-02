export type SocialMetric = {
  id: string;
  title: string;
  value: string | number;
  helperText?: string;
};

export type SocialFeatureStatus = "healthy" | "warning" | "critical";

export type SocialFeatureCardItem = {
  id: string;
  title: string;
  description: string;
  status: SocialFeatureStatus;
  totalCount: number;
  trendLabel: string;
};

export type ModerationQueueItem = {
  id: string;
  title: string;
  category: "post" | "story" | "comment" | "chat" | "group";
  reportedBy: string;
  reason: string;
  createdAt: string;
  priority: "low" | "medium" | "high";
};

export type SocialActivityStatus = "published" | "flagged" | "review" | "live";

export type SocialActivityRow = {
  id: string;
  actorName: string;
  actorType: "fan" | "brand" | "admin";
  activityType:
    | "post_created"
    | "story_posted"
    | "group_created"
    | "chat_started"
    | "live_started"
    | "content_flagged";
  targetLabel: string;
  engagementCount: number;
  createdAt: string;
  status: SocialActivityStatus;
};