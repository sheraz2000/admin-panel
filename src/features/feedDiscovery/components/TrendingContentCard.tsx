import Button from "../../../shared/components/ui/Button";
import { Card, CardHeader } from "../../../shared/components/ui/Card";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type {
  DiscoveryContentType,
  DiscoverySurface,
  FlaggedDiscoveryItem,
  FlaggedDiscoveryStatus,
  HighlightedDiscoveryItem,
  HighlightedDiscoveryPlacement,
  TrendingContentItem,
} from "../types";

type TrendingContentCardProps = {
  trendingItems: TrendingContentItem[];
  highlightedItems: HighlightedDiscoveryItem[];
  flaggedItems: FlaggedDiscoveryItem[];
};

function surfaceTone(surface: DiscoverySurface) {
  if (surface === "feed") return "info";
  if (surface === "explore") return "success";
  return "neutral";
}

function surfaceLabel(surface: DiscoverySurface) {
  if (surface === "feed") return "Feed";
  if (surface === "explore") return "Explore";
  return "Search";
}

function contentTypeLabel(type: DiscoveryContentType) {
  const map: Record<DiscoveryContentType, string> = {
    post: "Post",
    story: "Story",
    collection: "Collection",
    product: "Product",
    campaign: "Campaign",
  };

  return map[type];
}

function placementLabel(placement: HighlightedDiscoveryPlacement) {
  const map: Record<HighlightedDiscoveryPlacement, string> = {
    hero_carousel: "Hero Carousel",
    rising_now: "Rising Now",
    editor_pick: "Editor Pick",
    search_spotlight: "Search Spotlight",
  };

  return map[placement];
}

function flaggedStatusTone(status: FlaggedDiscoveryStatus) {
  if (status === "review") return "warning";
  if (status === "limited") return "danger";
  return "info";
}

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-slate-500">{subtitle}</p>
    </div>
  );
}

export default function TrendingContentCard({
  trendingItems,
  highlightedItems,
  flaggedItems,
}: TrendingContentCardProps) {
  const hasContent =
    trendingItems.length > 0 ||
    highlightedItems.length > 0 ||
    flaggedItems.length > 0;

  return (
    <Card className="rounded-3xl">
      <CardHeader
        title="Trending Content & Discovery Signals"
        subtitle="Track what is rising, highlighted, and limited across feed, explore, and search."
        action={
          <Button variant="outline" size="sm">
            Open Discovery Queue
          </Button>
        }
      />

      {!hasContent ? (
        <EmptyState
          title="No discovery signals found"
          description="There are no trending, highlighted, or flagged items to show right now."
          className="min-h-[200px] bg-slate-50"
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <SectionHeading
              title="Trending Now"
              subtitle="Top discovery items currently outperforming baseline engagement."
            />

            <div className="mt-4 space-y-3">
              {trendingItems.map((item) => (
                <div
                  key={item.id}
                  data-hover="surface"
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h4>
                    <StatusBadge tone={surfaceTone(item.surface)}>
                      {surfaceLabel(item.surface)}
                    </StatusBadge>
                    <StatusBadge tone="default">
                      {contentTypeLabel(item.contentType)}
                    </StatusBadge>
                  </div>

                  <p className="mt-2 text-sm text-slate-600">{item.creatorName}</p>

                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3">
                    <div>
                      <p className="text-xs text-slate-500">Impressions</p>
                      <p className="mt-1 text-sm font-medium text-slate-900">
                        {item.impressions.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Engagement</p>
                      <p className="mt-1 text-sm font-medium text-slate-900">
                        {item.engagementRate.toFixed(1)}%
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-5 text-slate-500">
                    {item.trendLabel}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <SectionHeading
              title="Highlighted Items"
              subtitle="Items currently receiving editorial or premium discovery placement."
            />

            <div className="mt-4 space-y-3">
              {highlightedItems.map((item) => (
                <div
                  key={item.id}
                  data-hover="surface"
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h4>
                    <StatusBadge tone="info">
                      {placementLabel(item.placement)}
                    </StatusBadge>
                  </div>

                  <p className="mt-2 text-sm text-slate-600">{item.ownerName}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.reason}
                  </p>

                  <div className="mt-4 rounded-2xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">Scheduled</p>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {formatDate(item.scheduledAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <SectionHeading
              title="Flagged Discovery Items"
              subtitle="Items that are limited or escalated because of quality and safety signals."
            />

            <div className="mt-4 space-y-3">
              {flaggedItems.map((item) => (
                <div
                  key={item.id}
                  data-hover="surface"
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h4>
                    <StatusBadge tone={surfaceTone(item.surface)}>
                      {surfaceLabel(item.surface)}
                    </StatusBadge>
                    <StatusBadge tone={flaggedStatusTone(item.status)}>
                      {item.status}
                    </StatusBadge>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.reason}
                  </p>

                  <div className="mt-4 rounded-2xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">Reports</p>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {item.reports.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
