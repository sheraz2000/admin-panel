import { Card, CardHeader } from "../../../shared/components/ui/Card";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { PlatformHealthItem } from "../types";

type PlatformHealthCardProps = {
  items: PlatformHealthItem[];
};

function statusTone(status: PlatformHealthItem["status"]) {
  if (status === "operational") return "success";
  if (status === "degraded") return "warning";
  return "danger";
}

export default function PlatformHealthCard({
  items,
}: PlatformHealthCardProps) {
  return (
    <Card className="rounded-3xl">
      <CardHeader
        title="Platform Health"
        subtitle="Core performance and operational indicators across the platform."
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">
                  {item.value}
                </p>
                {item.helperText ? (
                  <p className="mt-2 text-xs text-slate-500">{item.helperText}</p>
                ) : null}
              </div>

              <StatusBadge tone={statusTone(item.status)}>
                {item.status}
              </StatusBadge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
