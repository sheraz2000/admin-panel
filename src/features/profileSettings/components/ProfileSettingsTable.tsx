import Button from "../../../shared/components/ui/Button";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import Table, { type TableColumn } from "../../../shared/components/ui/Table";
import type { ProfileSettingsRow } from "../types";

type ProfileSettingsTableProps = {
  data: ProfileSettingsRow[];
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

function statusTone(status: ProfileSettingsRow["status"]) {
  if (status === "complete") return "success";
  if (status === "verified") return "info";
  if (status === "incomplete") return "warning";
  if (status === "privacy_review") return "warning";
  return "danger";
}

export default function ProfileSettingsTable({
  data,
}: ProfileSettingsTableProps) {
  const columns: TableColumn<ProfileSettingsRow>[] = [
    {
      key: "user",
      header: "User",
      render: (row) => (
        <div className="min-w-[220px]">
          <p className="font-medium text-slate-900">{row.fullName}</p>
          <p className="text-xs text-slate-500">
            {row.email} • {row.role}
          </p>
        </div>
      ),
    },
    {
      key: "completion",
      header: "Completion",
      render: (row) => (
        <div className="min-w-[160px]">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{row.profileCompletion}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-slate-900"
              style={{ width: `${row.profileCompletion}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      key: "privacy",
      header: "Privacy",
      render: (row) => row.privacyLevel,
    },
    {
      key: "paymentMethods",
      header: "Payment Methods",
      align: "center",
      render: (row) => row.paymentMethods.toLocaleString(),
    },
    {
      key: "contributions",
      header: "Contributions",
      align: "center",
      render: (row) => row.contributionsCount.toLocaleString(),
    },
    {
      key: "supportTickets",
      header: "Support Tickets",
      align: "center",
      render: (row) => row.supportTickets.toLocaleString(),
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
            Manage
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
          title="No profiles found"
          description="There is no profile settings activity to show right now."
        />
      }
    />
  );
}
