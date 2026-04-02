import Button from "../../../shared/components/ui/Button";
import { Card, CardHeader } from "../../../shared/components/ui/Card";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { DisputeSnapshotItem } from "../types";

type DisputeSnapshotCardProps = {
  items: DisputeSnapshotItem[];
};

function priorityTone(priority: DisputeSnapshotItem["priority"]) {
  if (priority === "high") return "danger";
  if (priority === "medium") return "warning";
  return "default";
}

export default function DisputeSnapshotCard({
  items,
}: DisputeSnapshotCardProps) {
  return (
    <Card className="rounded-3xl">
      <CardHeader
        title="Refunds & Disputes"
        subtitle="Financial cases and escalations that currently need admin attention."
      />

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <StatusBadge tone={priorityTone(item.priority)}>
                  {item.priority}
                </StatusBadge>
              </div>

              <p className="mt-1 text-sm text-slate-500">Type: {item.type}</p>

              {typeof item.amount === "number" ? (
                <p className="mt-1 text-xs text-slate-500">
                  Value: ${item.amount.toLocaleString()}
                </p>
              ) : null}
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs text-slate-500">Open Cases</p>
                <p className="text-lg font-semibold text-slate-900">
                  {item.pendingCount.toLocaleString()}
                </p>
              </div>

              <Button size="sm" variant="outline">
                Open
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
