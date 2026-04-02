import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { CampaignActivityRow } from "../types";

type CampaignActivityMobileListProps = {
  data: CampaignActivityRow[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function statusTone(status: CampaignActivityRow["status"]) {
  if (status === "live") return "success";
  if (status === "review") return "warning";
  if (status === "pending") return "default";
  if (status === "completed") return "info";
  return "danger";
}

export default function CampaignActivityMobileList({
  data,
}: CampaignActivityMobileListProps) {
  if (!data.length) {
    return (
      <EmptyState
        title="No campaigns found"
        description="There is no campaign activity to show right now."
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
                  {row.campaignTitle}
                </h3>
                <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
              </div>

              <p className="mt-1 text-sm text-slate-600">{row.brandName}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3">
            <div>
              <p className="text-xs text-slate-500">Goal</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                ${row.goalAmount.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Raised</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                ${row.amountRaised.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Backers</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.backerCount.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Created</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {formatDate(row.createdAt)}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Funding progress</span>
              <span>{row.progressPercent.toFixed(1)}%</span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-slate-900"
                style={{ width: `${Math.min(row.progressPercent, 100)}%` }}
              />
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button variant="outline" fullWidth>
              View
            </Button>
            <Button variant="ghost" fullWidth>
              Moderate
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
