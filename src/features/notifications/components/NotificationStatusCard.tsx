import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { NotificationStatusCardItem } from "../types";

type NotificationStatusCardProps = {
  item: NotificationStatusCardItem;
};

function statusTone(status: NotificationStatusCardItem["status"]) {
  if (status === "healthy") return "success";
  if (status === "warning") return "warning";
  return "danger";
}

export default function NotificationStatusCard({
  item,
}: NotificationStatusCardProps) {
  return (
    <Card className="rounded-3xl">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
            <StatusBadge tone={statusTone(item.status)}>{item.status}</StatusBadge>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-slate-50 p-4">
        <p className="text-xs text-slate-500">Tracked Volume</p>
        <p className="mt-1 text-lg font-semibold text-slate-900">
          {item.totalCount.toLocaleString()}
        </p>
        <p className="mt-2 text-xs text-slate-500">{item.trendLabel}</p>
      </div>

      <div className="mt-4 flex gap-2">
        <Button variant="outline" fullWidth>
          View Details
        </Button>
        <Button variant="ghost" fullWidth>
          Open Report
        </Button>
      </div>
    </Card>
  );
}
