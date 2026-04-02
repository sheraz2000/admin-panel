import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { ProfileSettingsRow } from "../types";

type ProfileSettingsMobileListProps = {
  data: ProfileSettingsRow[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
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

export default function ProfileSettingsMobileList({
  data,
}: ProfileSettingsMobileListProps) {
  if (!data.length) {
    return (
      <EmptyState
        title="No profiles found"
        description="There is no profile settings activity to show right now."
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
                  {row.fullName}
                </h3>
                <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
              </div>

              <p className="mt-1 text-sm text-slate-600">
                {row.email} • {row.role}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Profile completion</span>
              <span>{row.profileCompletion}%</span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-slate-900"
                style={{ width: `${row.profileCompletion}%` }}
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3">
            <div>
              <p className="text-xs text-slate-500">Privacy</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.privacyLevel}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Payment Methods</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.paymentMethods.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Contributions</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.contributionsCount.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Support Tickets</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.supportTickets.toLocaleString()}
              </p>
            </div>

            <div className="col-span-2">
              <p className="text-xs text-slate-500">Created</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {formatDate(row.createdAt)}
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button variant="outline" fullWidth>
              View
            </Button>
            <Button variant="ghost" fullWidth>
              Manage
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
