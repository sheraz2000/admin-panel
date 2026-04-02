import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { AuthMethod } from "../types";

type AuthMethodCardProps = {
  item: AuthMethod;
};

function providerLabel(provider: AuthMethod["provider"]) {
  if (provider === "email") return "Email";
  if (provider === "google") return "Google";
  if (provider === "apple") return "Apple";
  return "Phone / SMS";
}

function providerTone(status: AuthMethod["status"]) {
  if (status === "enabled") return "success";
  if (status === "maintenance") return "warning";
  return "danger";
}

export default function AuthMethodCard({ item }: AuthMethodCardProps) {
  return (
    <Card className="rounded-3xl">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
            <StatusBadge tone={providerTone(item.status)}>{item.status}</StatusBadge>
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3">
        <div>
          <p className="text-xs text-slate-500">Provider</p>
          <p className="mt-1 text-sm font-medium text-slate-900">
            {providerLabel(item.provider)}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Adoption Rate</p>
          <p className="mt-1 text-sm font-medium text-slate-900">
            {item.adoptionRate}%
          </p>
        </div>

        <div className="col-span-2">
          <p className="text-xs text-slate-500">Total Users</p>
          <p className="mt-1 text-sm font-medium text-slate-900">
            {item.totalUsers.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-slate-900"
          style={{ width: `${item.adoptionRate}%` }}
        />
      </div>

      <div className="mt-4 flex gap-2">
        <Button variant="outline" fullWidth>
          Configure
        </Button>
        <Button variant="ghost" fullWidth>
          View Logs
        </Button>
      </div>
    </Card>
  );
}
