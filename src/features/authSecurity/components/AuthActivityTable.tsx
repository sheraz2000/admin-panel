import Button from "../../../shared/components/ui/Button";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import Table, { type TableColumn } from "../../../shared/components/ui/Table";
import type { AuthActivityRow } from "../types";

type AuthActivityTableProps = {
  data: AuthActivityRow[];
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

function providerLabel(provider: AuthActivityRow["provider"]) {
  if (provider === "email") return "Email";
  if (provider === "google") return "Google";
  if (provider === "apple") return "Apple";
  return "Phone / SMS";
}

function statusTone(status: AuthActivityRow["status"]) {
  if (status === "success") return "success";
  if (status === "warning") return "warning";
  return "danger";
}

export default function AuthActivityTable({ data }: AuthActivityTableProps) {
  const columns: TableColumn<AuthActivityRow>[] = [
    {
      key: "user",
      header: "User",
      render: (row) => (
        <div className="min-w-[200px]">
          <p className="font-medium text-slate-900">{row.userName}</p>
          <p className="text-xs text-slate-500">{row.email}</p>
        </div>
      ),
    },
    {
      key: "event",
      header: "Event",
      render: (row) => (
        <div className="min-w-[220px]">
          <p className="text-slate-900">{row.event}</p>
          <p className="text-xs text-slate-500">{row.id}</p>
        </div>
      ),
    },
    {
      key: "provider",
      header: "Provider",
      render: (row) => providerLabel(row.provider),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
      ),
    },
    {
      key: "ipAddress",
      header: "IP Address",
      render: (row) => row.ipAddress,
    },
    {
      key: "location",
      header: "Location",
      render: (row) => row.location,
    },
    {
      key: "timestamp",
      header: "Time",
      render: (row) => formatDate(row.timestamp),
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
          title="No activity found"
          description="There are no authentication events to show right now."
        />
      }
    />
  );
}
