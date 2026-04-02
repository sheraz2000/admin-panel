import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { AuthActivityRow } from "../types";

type AuthActivityMobileListProps = {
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

export default function AuthActivityMobileList({
  data,
}: AuthActivityMobileListProps) {
  if (!data.length) {
    return (
      <EmptyState
        title="No activity found"
        description="There are no authentication events to show right now."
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
                  {row.userName}
                </h3>
                <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
              </div>

              <p className="mt-1 truncate text-sm text-slate-600">{row.email}</p>
              <p className="mt-2 text-sm text-slate-900">{row.event}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3">
            <div>
              <p className="text-xs text-slate-500">Provider</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {providerLabel(row.provider)}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">IP Address</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.ipAddress}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Location</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.location}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Time</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {formatDate(row.timestamp)}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <Button variant="outline" fullWidth>
              View Event
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
