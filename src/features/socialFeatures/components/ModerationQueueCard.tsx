import Button from "../../../shared/components/ui/Button";
import { Card, CardHeader } from "../../../shared/components/ui/Card";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { ModerationQueueItem } from "../types";

type ModerationQueueCardProps = {
  items: ModerationQueueItem[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function priorityTone(priority: ModerationQueueItem["priority"]) {
  if (priority === "high") return "danger";
  if (priority === "medium") return "warning";
  return "default";
}

export default function ModerationQueueCard({
  items,
}: ModerationQueueCardProps) {
  return (
    <Card className="rounded-3xl">
      <CardHeader
        title="Moderation Queue"
        subtitle="Reported social items that need admin review."
      />

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <StatusBadge tone={priorityTone(item.priority)}>
                    {item.priority}
                  </StatusBadge>
                </div>

                <p className="mt-2 text-sm text-slate-600">{item.reason}</p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                  <span>ID: {item.id}</span>
                  <span>Category: {item.category}</span>
                  <span>Reported by: {item.reportedBy}</span>
                  <span>Time: {formatDate(item.createdAt)}</span>
                </div>
              </div>

              <div className="flex shrink-0 gap-2">
                <Button size="sm" variant="outline">
                  Review
                </Button>
                <Button size="sm" variant="ghost">
                  Dismiss
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
