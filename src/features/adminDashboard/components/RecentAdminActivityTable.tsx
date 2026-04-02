import Button from "../../../shared/components/ui/Button";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import Table, { type TableColumn } from "../../../shared/components/ui/Table";
import type { RecentAdminActivityRow } from "../types";

type RecentAdminActivityTableProps = {
  data: RecentAdminActivityRow[];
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

function actionLabel(type: RecentAdminActivityRow["actionType"]) {
  const map: Record<RecentAdminActivityRow["actionType"], string> = {
    user_reviewed: "User Reviewed",
    campaign_approved: "Campaign Approved",
    content_flagged: "Content Flagged",
    refund_requested: "Refund Requested",
    dispute_resolved: "Dispute Resolved",
    system_alert: "System Alert",
  };

  return map[type];
}

function statusTone(status: RecentAdminActivityRow["status"]) {
  if (status === "completed") return "success";
  if (status === "review") return "warning";
  if (status === "pending") return "default";
  return "danger";
}

export default function RecentAdminActivityTable({
  data,
}: RecentAdminActivityTableProps) {
  const columns: TableColumn<RecentAdminActivityRow>[] = [
    {
      key: "actor",
      header: "Actor",
      render: (row) => (
        <div className="min-w-[180px]">
          <p className="font-medium text-slate-900">{row.actorName}</p>
          <p className="text-xs uppercase text-slate-500">{row.module}</p>
        </div>
      ),
    },
    {
      key: "action",
      header: "Action",
      render: (row) => (
        <div className="min-w-[220px]">
          <p className="text-slate-900">{actionLabel(row.actionType)}</p>
          <p className="text-xs text-slate-500">{row.targetLabel}</p>
        </div>
      ),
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
          title="No admin activity found"
          description="There is no recent admin activity to show right now."
        />
      }
    />
  );
}
