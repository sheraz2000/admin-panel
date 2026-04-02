import Button from "../../../shared/components/ui/Button";
import { Card, CardHeader } from "../../../shared/components/ui/Card";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type {
  NotificationCategory,
  NotificationChannel,
  NotificationQueueJob,
  NotificationQueueStatus,
} from "../types";

type NotificationQueueCardProps = {
  items: NotificationQueueJob[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function channelLabel(channel: NotificationChannel) {
  if (channel === "push") return "Push";
  if (channel === "in_app") return "In-App";
  return "Email";
}

function categoryLabel(category: NotificationCategory) {
  const map: Record<NotificationCategory, string> = {
    social: "Social",
    campaign: "Campaign",
    commerce: "Commerce",
    chat: "Chat",
    live: "Live",
    loyalty: "Loyalty",
  };

  return map[category];
}

function statusTone(status: NotificationQueueStatus) {
  if (status === "queued") return "info";
  return "danger";
}

function priorityTone(priority: NotificationQueueJob["priority"]) {
  if (priority === "high") return "danger";
  if (priority === "medium") return "warning";
  return "default";
}

export default function NotificationQueueCard({
  items,
}: NotificationQueueCardProps) {
  return (
    <Card className="rounded-3xl">
      <CardHeader
        title="Notification Queue"
        subtitle="Queued and failed notification jobs that need delivery visibility."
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
                    {item.title}
                  </h3>
                  <StatusBadge tone={statusTone(item.status)}>
                    {item.status}
                  </StatusBadge>
                  <StatusBadge tone={priorityTone(item.priority)}>
                    {item.priority}
                  </StatusBadge>
                </div>

                <p className="mt-2 text-sm text-slate-600">{item.audienceLabel}</p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                  <span>ID: {item.id}</span>
                  <span>Channel: {channelLabel(item.channel)}</span>
                  <span>Category: {categoryLabel(item.category)}</span>
                  <span>Recipients: {item.recipientsCount.toLocaleString()}</span>
                  <span>Queued: {formatDate(item.queuedAt)}</span>
                </div>
              </div>

              <div className="flex shrink-0 gap-2">
                <Button size="sm" variant="outline">
                  View
                </Button>
                <Button size="sm">
                  {item.status === "failed" ? "Retry" : "Process"}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
