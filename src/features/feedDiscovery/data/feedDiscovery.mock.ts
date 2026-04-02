import type {
  DiscoveryStatusCardItem,
  FeedActivityRow,
  FeedDiscoveryMetric,
  FlaggedDiscoveryItem,
  HighlightedDiscoveryItem,
  TrendingContentItem,
} from "../types";

export const feedDiscoveryOverviewMetrics: FeedDiscoveryMetric[] = [
  {
    id: "feed-metric-1",
    title: "Feed Impressions",
    value: "18.4M",
    helperText: "Home feed content views across the current reporting window",
  },
  {
    id: "feed-metric-2",
    title: "Explore Reach",
    value: "6.9M",
    helperText: "Unique users reached through explore and discovery placements",
  },
  {
    id: "feed-metric-3",
    title: "Search Queries",
    value: "284,510",
    helperText: "Searches executed across products, creators, and campaigns",
  },
  {
    id: "feed-metric-4",
    title: "Trending Items",
    value: "38",
    helperText: "Items currently beating baseline engagement thresholds",
  },
  {
    id: "feed-metric-5",
    title: "Highlighted Items",
    value: "72",
    helperText: "Editorial or algorithmic discovery placements active right now",
  },
  {
    id: "feed-metric-6",
    title: "Flagged Discovery Items",
    value: "18",
    helperText: "Limited items waiting for ranking or moderation review",
  },
];

export const discoveryStatusCards: DiscoveryStatusCardItem[] = [
  {
    id: "discovery-status-1",
    title: "Feed Delivery",
    description:
      "Monitor feed freshness, ranking stability, and impression flow across top-performing inventory.",
    status: "healthy",
    totalCount: 18420000,
    trendLabel: "Feed click-through rate is holding at 7.8% this week",
  },
  {
    id: "discovery-status-2",
    title: "Explore Discovery",
    description:
      "Track explore placement quality, category routing, and rising content visibility across discovery shelves.",
    status: "warning",
    totalCount: 142,
    trendLabel: "142 items need category or freshness tuning before wider rollout",
  },
  {
    id: "discovery-status-3",
    title: "Search Relevance",
    description:
      "Review search intent matching, result quality, and query success for high-volume discovery terms.",
    status: "healthy",
    totalCount: 284510,
    trendLabel: "Zero-result queries are down 11.2% compared with last week",
  },
  {
    id: "discovery-status-4",
    title: "Discovery Safety",
    description:
      "Keep flagged items, limited visibility decisions, and sensitive ranking controls within policy guardrails.",
    status: "warning",
    totalCount: 18,
    trendLabel: "18 items are currently visibility-limited pending trust review",
  },
];

export const trendingContentItems: TrendingContentItem[] = [
  {
    id: "trend-1001",
    title: "Spring Launch Reel",
    creatorName: "Nova Studio",
    contentType: "story",
    surface: "feed",
    impressions: 842000,
    engagementRate: 12.8,
    trendLabel: "+28.4% impressions over the last 24 hours",
  },
  {
    id: "trend-1002",
    title: "Eco Desk Setup Guide",
    creatorName: "GreenFlow Studio",
    contentType: "post",
    surface: "explore",
    impressions: 611300,
    engagementRate: 9.7,
    trendLabel: "+19.1% saves after explore placement refresh",
  },
  {
    id: "trend-1003",
    title: "Creator Toolkit Drop",
    creatorName: "Luxe Creations",
    contentType: "product",
    surface: "search",
    impressions: 394200,
    engagementRate: 8.4,
    trendLabel: "+15.6% search click-through on branded queries",
  },
];

export const highlightedDiscoveryItems: HighlightedDiscoveryItem[] = [
  {
    id: "highlight-2001",
    title: "Smart Desk Pro Collection",
    ownerName: "Orbit Labs",
    placement: "hero_carousel",
    reason: "Pinned to the productivity shelf after a strong save-to-view ratio.",
    scheduledAt: "2026-04-02T09:15:00Z",
  },
  {
    id: "highlight-2002",
    title: "Creator Tools for Small Teams",
    ownerName: "Luxe Creations",
    placement: "editor_pick",
    reason: "Selected by editorial for creator economy relevance and clean policy score.",
    scheduledAt: "2026-04-02T10:05:00Z",
  },
  {
    id: "highlight-2003",
    title: "Wireless Desk Lamp",
    ownerName: "Search Index",
    placement: "search_spotlight",
    reason: "Featured for a sustained spike in purchase intent and low bounce rate.",
    scheduledAt: "2026-04-02T11:00:00Z",
  },
];

export const flaggedDiscoveryItems: FlaggedDiscoveryItem[] = [
  {
    id: "flag-3001",
    title: "Flash Giveaway Post",
    surface: "explore",
    reason: "Possible misleading reward language detected in the caption.",
    reports: 24,
    status: "review",
  },
  {
    id: "flag-3002",
    title: "Limited-Time Drop Collection",
    surface: "feed",
    reason: "High negative feedback rate triggered reduced ranking distribution.",
    reports: 17,
    status: "limited",
  },
  {
    id: "flag-3003",
    title: "Creator Toolkit Bundle",
    surface: "search",
    reason: "Escalated after repeated search safety matches on promotional copy.",
    reports: 9,
    status: "escalated",
  },
];

export const feedActivityRows: FeedActivityRow[] = [
  {
    id: "feed-4001",
    title: "Spring Launch Reel",
    ownerName: "Nova Studio",
    surface: "feed",
    activityType: "trend_surge",
    impressions: 842000,
    deltaLabel: "+28.4% impressions vs previous day",
    createdAt: "2026-04-02T08:20:00Z",
    status: "boosted",
  },
  {
    id: "feed-4002",
    title: "Smart Desk Pro Collection",
    ownerName: "Orbit Labs",
    surface: "explore",
    activityType: "highlight_applied",
    impressions: 164500,
    deltaLabel: "Hero carousel slot refreshed for productivity cluster",
    createdAt: "2026-04-02T08:55:00Z",
    status: "stable",
  },
  {
    id: "feed-4003",
    title: "Wireless Desk Lamp",
    ownerName: "Search Index",
    surface: "search",
    activityType: "query_spike",
    impressions: 92100,
    deltaLabel: "+14.2% query volume from workspace setup searches",
    createdAt: "2026-04-02T09:35:00Z",
    status: "stable",
  },
  {
    id: "feed-4004",
    title: "Flash Giveaway Post",
    ownerName: "Pulse Market",
    surface: "explore",
    activityType: "content_flagged",
    impressions: 48200,
    deltaLabel: "24 reports created within 40 minutes of ranking expansion",
    createdAt: "2026-04-02T10:10:00Z",
    status: "flagged",
  },
  {
    id: "feed-4005",
    title: "Eco Desk Setup Guide",
    ownerName: "GreenFlow Studio",
    surface: "feed",
    activityType: "ranking_adjusted",
    impressions: 128400,
    deltaLabel: "Freshness boost applied after strong save completion rate",
    createdAt: "2026-04-02T10:40:00Z",
    status: "review",
  },
  {
    id: "feed-4006",
    title: "Creator Toolkit Bundle",
    ownerName: "Luxe Creations",
    surface: "search",
    activityType: "safety_review",
    impressions: 31900,
    deltaLabel: "Search visibility temporarily limited during policy verification",
    createdAt: "2026-04-02T11:15:00Z",
    status: "review",
  },
];
