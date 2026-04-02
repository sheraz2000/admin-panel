import Button from "../../../shared/components/ui/Button";
import { Card, CardHeader } from "../../../shared/components/ui/Card";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { SupportRequestItem } from "../types";

type SupportRequestsCardProps = {
  items: SupportRequestItem[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function priorityTone(priority: SupportRequestItem["priority"]) {
  if (priority === "high") return "danger";
  if (priority === "medium") return "warning";
  return "default";
}

function statusTone(status: SupportRequestItem["status"]) {
  if (status === "resolved") return "success";
  if (status === "in_progress") return "info";
  return "warning";
}

export default function SupportRequestsCard({
  items,
}: SupportRequestsCardProps) {
  return (
    <Card className="rounded-3xl">
      <CardHeader
        title="Support Requests"
        subtitle="Recent profile, payment, privacy, and account-related support tickets."
      />

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50"
          >
            <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {item.issueTitle}
                  </h3>
                  <StatusBadge tone={priorityTone(item.priority)}>
                    {item.priority}
                  </StatusBadge>
                  <StatusBadge tone={statusTone(item.status)}>
                    {item.status}
                  </StatusBadge>
                </div>

                <p className="mt-2 text-sm text-slate-600">{item.userName}</p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                  <span>ID: {item.id}</span>
                  <span>Category: {item.category}</span>
                  <span>Created: {formatDate(item.createdAt)}</span>
                </div>
              </div>

              <div className="flex shrink-0 gap-2">
                <Button size="sm" variant="outline">
                  View
                </Button>
                <Button size="sm">Resolve</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
