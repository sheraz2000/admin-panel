export type FeedDiscoveryMetric = {
  id: string;
  title: string;
  value: string | number;
  helperText?: string;
};

export type DiscoveryHealthStatus = "healthy" | "warning" | "critical";

export type DiscoveryStatusCardItem = {
  id: string;
  title: string;
  description: string;
  status: DiscoveryHealthStatus;
  totalCount: number;
  trendLabel: string;
};

export type DiscoverySurface = "feed" | "explore" | "search";

export type DiscoveryContentType =
  | "post"
  | "story"
  | "collection"
  | "product"
  | "campaign";

export type TrendingContentItem = {
  id: string;
  title: string;
  creatorName: string;
  contentType: DiscoveryContentType;
  surface: DiscoverySurface;
  impressions: number;
  engagementRate: number;
  trendLabel: string;
};

export type HighlightedDiscoveryPlacement =
  | "hero_carousel"
  | "rising_now"
  | "editor_pick"
  | "search_spotlight";

export type HighlightedDiscoveryItem = {
  id: string;
  title: string;
  ownerName: string;
  placement: HighlightedDiscoveryPlacement;
  reason: string;
  scheduledAt: string;
};

export type FlaggedDiscoveryStatus = "review" | "limited" | "escalated";

export type FlaggedDiscoveryItem = {
  id: string;
  title: string;
  surface: DiscoverySurface;
  reason: string;
  reports: number;
  status: FlaggedDiscoveryStatus;
};

export type FeedActivityStatus = "stable" | "boosted" | "review" | "flagged";

export type FeedActivityType =
  | "trend_surge"
  | "highlight_applied"
  | "query_spike"
  | "ranking_adjusted"
  | "content_flagged"
  | "safety_review";

export type FeedActivityRow = {
  id: string;
  title: string;
  ownerName: string;
  surface: DiscoverySurface;
  activityType: FeedActivityType;
  impressions: number;
  deltaLabel: string;
  createdAt: string;
  status: FeedActivityStatus;
};
