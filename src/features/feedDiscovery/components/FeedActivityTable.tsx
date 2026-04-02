import Button from "../../../shared/components/ui/Button";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import Table, { type TableColumn } from "../../../shared/components/ui/Table";
import type {
  DiscoverySurface,
  FeedActivityRow,
  FeedActivityStatus,
  FeedActivityType,
} from "../types";

type FeedActivityTableProps = {
  data: FeedActivityRow[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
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

export default function FeedActivityTable({ data }: FeedActivityTableProps) {
  const columns: TableColumn<FeedActivityRow>[] = [
    {
      key: "content",
      header: "Content",
      render: (row) => (
        <div className="min-w-[220px]">
          <p className="font-medium text-slate-900">{row.title}</p>
          <p className="text-xs text-slate-500">{row.ownerName}</p>
        </div>
      ),
    },
    {
      key: "surfaceActivity",
      header: "Surface / Activity",
      render: (row) => (
        <div className="min-w-[220px]">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge tone={surfaceTone(row.surface)}>
              {surfaceLabel(row.surface)}
            </StatusBadge>
            <span className="text-sm text-slate-900">
              {activityLabel(row.activityType)}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "impressions",
      header: "Impressions",
      align: "right",
      render: (row) => row.impressions.toLocaleString(),
    },
    {
      key: "change",
      header: "Update",
      render: (row) => (
        <div className="min-w-[240px] text-sm text-slate-600">{row.deltaLabel}</div>
      ),
    },
    {
      key: "createdAt",
      header: "Time",
      width: "180px",
      cellClassName: "whitespace-nowrap",
      render: (row) => (
        <span className="whitespace-nowrap text-sm text-slate-700">
          {formatDate(row.createdAt)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: () => (
        <div className="flex justify-end gap-2">
          <Button size="sm" variant="outline">
            View
          </Button>
          <Button size="sm" variant="ghost">
            Inspect
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={data}
      rowKey={(row) => row.id}
      emptyState={
        <EmptyState
          title="No feed activity found"
          description="There is no recent feed or discovery activity to show."
        />
      }
    />
  );
}
