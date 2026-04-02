import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type {
  DiscoverySurface,
  FeedActivityRow,
  FeedActivityStatus,
  FeedActivityType,
} from "../types";

type FeedActivityMobileListProps = {
  data: FeedActivityRow[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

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

function activityLabel(type: FeedActivityType) {
  const map: Record<FeedActivityType, string> = {
    trend_surge: "Trend Surge",
    highlight_applied: "Highlight Applied",
    query_spike: "Query Spike",
    ranking_adjusted: "Ranking Adjusted",
    content_flagged: "Content Flagged",
    safety_review: "Safety Review",
  };

  return map[type];
}

function statusTone(status: FeedActivityStatus) {
  if (status === "stable") return "default";
  if (status === "boosted") return "success";
  if (status === "review") return "warning";
  return "danger";
}

export default function FeedActivityMobileList({
  data,
}: FeedActivityMobileListProps) {
  if (!data.length) {
    return (
      <EmptyState
        title="No feed activity found"
        description="There is no recent feed or discovery activity to show."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {data.map((row) => (
        <Card key={row.id} className="rounded-3xl">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  {row.title}
                </h3>
                <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
              </div>

              <p className="mt-2 text-sm text-slate-600">{row.ownerName}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">Surface</p>
              <div className="mt-1">
                <StatusBadge tone={surfaceTone(row.surface)}>
                  {surfaceLabel(row.surface)}
                </StatusBadge>
              </div>
            </div>

            <div>
              <p className="text-xs text-slate-500">Activity</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {activityLabel(row.activityType)}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Impressions</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.impressions.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Update</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.deltaLabel}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Time</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {formatDate(row.createdAt)}
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button variant="outline" fullWidth>
              View
            </Button>
            <Button variant="ghost" fullWidth>
              Inspect
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
