import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type {
  NotificationActivityRow,
  NotificationActivityStatus,
  NotificationCategory,
  NotificationChannel,
} from "../types";

type NotificationActivityMobileListProps = {
  data: NotificationActivityRow[];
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

function channelTone(channel: NotificationChannel) {
  if (channel === "push") return "info";
  if (channel === "in_app") return "success";
  return "neutral";
}

function statusTone(status: NotificationActivityStatus) {
  if (status === "delivered") return "success";
  if (status === "queued") return "info";
  if (status === "failed") return "danger";
  return "neutral";
}

function openRateLabel(openRate?: number) {
  if (openRate === undefined) return "-";
  return `${openRate.toFixed(1)}%`;
}

export default function NotificationActivityMobileList({
  data,
}: NotificationActivityMobileListProps) {
  if (!data.length) {
    return (
      <EmptyState
        title="No notification activity found"
        description="There are no recent notification events to show."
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
                  {row.title}
                </h3>
                <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
              </div>

              <p className="mt-2 text-sm text-slate-600">{row.audienceLabel}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">Category</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {categoryLabel(row.category)}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Channel</p>
              <div className="mt-1">
                <StatusBadge tone={channelTone(row.channel)}>
                  {channelLabel(row.channel)}
                </StatusBadge>
              </div>
            </div>

            <div>
              <p className="text-xs text-slate-500">Recipients</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.recipientsCount.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Open Rate</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {openRateLabel(row.openRate)}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Time</p>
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
