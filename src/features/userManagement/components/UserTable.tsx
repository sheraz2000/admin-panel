import Button from "../../../shared/components/ui/Button";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import Table, { type TableColumn } from "../../../shared/components/ui/Table";
import type { UserManagementRow } from "../types";

type UserTableProps = {
  data: UserManagementRow[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function roleLabel(role: UserManagementRow["role"]) {
  if (role === "fan") return "Fan";
  if (role === "brand") return "Brand";
  return "Admin";
}

function statusTone(status: UserManagementRow["status"]) {
  if (status === "active") return "success";
  if (status === "pending") return "warning";
  return "danger";
}

export default function UserTable({ data }: UserTableProps) {
  const columns: TableColumn<UserManagementRow>[] = [
    {
      key: "user",
      header: "User",
      render: (row) => (
        <div className="flex min-w-[220px] items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-sm font-semibold text-slate-700">
            {row.fullName.slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium text-slate-900">{row.fullName}</p>
            <p className="truncate text-xs text-slate-500">{row.id}</p>
          </div>
        </div>
      ),
    },
    {
      key: "contact",
      header: "Contact",
      render: (row) => (
        <div className="min-w-[220px]">
          <p className="truncate text-slate-900">{row.email}</p>
          <p className="truncate text-xs text-slate-500">{row.phone}</p>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      render: (row) => <span className="font-medium">{roleLabel(row.role)}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <StatusBadge tone={statusTone(row.status)}>
          {row.status}
        </StatusBadge>
      ),
    },
    {
      key: "followers",
      header: "Followers",
      align: "center",
      render: (row) => row.followers.toLocaleString(),
    },
    {
      key: "orders",
      header: "Orders",
      align: "center",
      render: (row) => row.totalOrders.toLocaleString(),
    },
    {
      key: "joinedAt",
      header: "Joined",
      render: (row) => formatDate(row.joinedAt),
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
            Edit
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
          title="No users found"
          description="Try adjusting your search or filter options."
        />
      }
    />
  );
}
