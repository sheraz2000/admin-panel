import Button from "../../../shared/components/ui/Button";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import Table, { type TableColumn } from "../../../shared/components/ui/Table";
import type { SocialActivityRow } from "../types";

type SocialActivityTableProps = {
  data: SocialActivityRow[];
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

function activityLabel(type: SocialActivityRow["activityType"]) {
  const map: Record<SocialActivityRow["activityType"], string> = {
    post_created: "Post Created",
    story_posted: "Story Posted",
    group_created: "Group Created",
    chat_started: "Chat Started",
    live_started: "Live Started",
    content_flagged: "Content Flagged",
  };

  return map[type];
}

function statusTone(status: SocialActivityRow["status"]) {
  if (status === "published") return "success";
  if (status === "live") return "info";
  if (status === "review") return "warning";
  return "danger";
}

export default function SocialActivityTable({
  data,
}: SocialActivityTableProps) {
  const columns: TableColumn<SocialActivityRow>[] = [
    {
      key: "actor",
      header: "Actor",
      render: (row) => (
        <div className="min-w-[180px]">
          <p className="font-medium text-slate-900">{row.actorName}</p>
          <p className="text-xs uppercase text-slate-500">{row.actorType}</p>
        </div>
      ),
    },
    {
      key: "activityType",
      header: "Activity",
      render: (row) => (
        <div className="min-w-[220px]">
          <p className="text-slate-900">{activityLabel(row.activityType)}</p>
          <p className="text-xs text-slate-500">{row.targetLabel}</p>
        </div>
      ),
    },
    {
      key: "engagementCount",
      header: "Engagement",
      align: "center",
      render: (row) => row.engagementCount.toLocaleString(),
    },
    {
      key: "createdAt",
      header: "Time",
      render: (row) => formatDate(row.createdAt),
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
            Moderate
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
          title="No activity found"
          description="There is no recent social activity to show."
        />
      }
    />
  );
}
