import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { UserManagementRow } from "../types";

type UserMobileListProps = {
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

export default function UserMobileList({ data }: UserMobileListProps) {
  if (!data.length) {
    return (
      <EmptyState
        title="No users found"
        description="Try adjusting your search or filter options."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {data.map((row) => (
        <Card key={row.id} className="rounded-3xl">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-sm font-semibold text-slate-700">
              {row.fullName.slice(0, 1).toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate text-sm font-semibold text-slate-900">
                  {row.fullName}
                </h3>
                <StatusBadge tone={statusTone(row.status)}>
                  {row.status}
                </StatusBadge>
              </div>

              <p className="mt-1 truncate text-sm text-slate-600">{row.email}</p>
              <p className="mt-1 text-xs text-slate-500">{row.id}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3">
            <div>
              <p className="text-xs text-slate-500">Role</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {roleLabel(row.role)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Joined</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {formatDate(row.joinedAt)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Followers</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.followers.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Orders</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.totalOrders.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button variant="outline" fullWidth>
              View
            </Button>
            <Button variant="ghost" fullWidth>
              Edit
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
