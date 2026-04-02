import Button from "../../../shared/components/ui/Button";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import Table, { type TableColumn } from "../../../shared/components/ui/Table";
import type { CampaignActivityRow } from "../types";

type CampaignActivityTableProps = {
  data: CampaignActivityRow[];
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

function statusTone(status: CampaignActivityRow["status"]) {
  if (status === "live") return "success";
  if (status === "review") return "warning";
  if (status === "pending") return "default";
  if (status === "completed") return "info";
  return "danger";
}

export default function CampaignActivityTable({
  data,
}: CampaignActivityTableProps) {
  const columns: TableColumn<CampaignActivityRow>[] = [
    {
      key: "campaign",
      header: "Campaign",
      render: (row) => (
        <div className="min-w-[220px]">
          <p className="font-medium text-slate-900">{row.campaignTitle}</p>
          <p className="text-xs text-slate-500">{row.brandName}</p>
        </div>
      ),
    },
    {
      key: "goal",
      header: "Goal",
      align: "right",
      render: (row) => `$${row.goalAmount.toLocaleString()}`,
    },
    {
      key: "raised",
      header: "Raised",
      align: "right",
      render: (row) => `$${row.amountRaised.toLocaleString()}`,
    },
    {
      key: "backers",
      header: "Backers",
      align: "center",
      render: (row) => row.backerCount.toLocaleString(),
    },
    {
      key: "progress",
      header: "Progress",
      render: (row) => (
        <div className="min-w-[170px]">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{row.progressPercent.toFixed(1)}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-slate-900"
              style={{ width: `${Math.min(row.progressPercent, 100)}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      key: "createdAt",
      header: "Created",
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
          title="No campaigns found"
          description="There is no campaign activity to show right now."
        />
      }
    />
  );
}
