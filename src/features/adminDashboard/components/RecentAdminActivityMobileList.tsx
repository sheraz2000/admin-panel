import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { RecentAdminActivityRow } from "../types";

type RecentAdminActivityMobileListProps = {
  data: RecentAdminActivityRow[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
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

export default function RecentAdminActivityMobileList({
  data,
}: RecentAdminActivityMobileListProps) {
  if (!data.length) {
    return (
      <EmptyState
        title="No admin activity found"
        description="There is no recent admin activity to show right now."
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
                  {row.actorName}
                </h3>
                <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
              </div>

              <p className="mt-1 text-xs uppercase text-slate-500">{row.module}</p>
              <p className="mt-2 text-sm text-slate-900">
                {actionLabel(row.actionType)}
              </p>
              <p className="mt-1 text-sm text-slate-500">{row.targetLabel}</p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Time</p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {formatDate(row.createdAt)}
            </p>
          </div>

          <div className="mt-4">
            <Button variant="outline" fullWidth>
              View Activity
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
