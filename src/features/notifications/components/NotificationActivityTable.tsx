import Button from "../../../shared/components/ui/Button";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import Table, { type TableColumn } from "../../../shared/components/ui/Table";
import type {
  NotificationActivityRow,
  NotificationActivityStatus,
  NotificationCategory,
  NotificationChannel,
} from "../types";

type NotificationActivityTableProps = {
  data: NotificationActivityRow[];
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

export default function NotificationActivityTable({
  data,
}: NotificationActivityTableProps) {
  const columns: TableColumn<NotificationActivityRow>[] = [
    {
      key: "notification",
      header: "Notification",
      render: (row) => (
        <div className="min-w-[220px]">
          <p className="font-medium text-slate-900">{row.title}</p>
          <p className="text-xs text-slate-500">{row.audienceLabel}</p>
        </div>
      ),
    },
    {
      key: "categoryChannel",
      header: "Category / Channel",
      render: (row) => (
        <div className="min-w-[190px]">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge tone="default">
              {categoryLabel(row.category)}
            </StatusBadge>
            <StatusBadge tone={channelTone(row.channel)}>
              {channelLabel(row.channel)}
            </StatusBadge>
          </div>
        </div>
      ),
    },
    {
      key: "recipients",
      header: "Recipients",
      align: "right",
      render: (row) => row.recipientsCount.toLocaleString(),
    },
    {
      key: "openRate",
      header: "Open Rate",
      align: "center",
      render: (row) => openRateLabel(row.openRate),
    },
    {
      key: "createdAt",
      header: "Time",
      render: (row) => formatDate(row.createdAt),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: () => (
        <div className="flex justify-end gap-2">
          <Button size="sm" variant="outline">
            View
          </Button>
          <Button size="sm" variant="ghost">
            Manage
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={data}
      rowKey={(row) => row.id}
      emptyState={
        <EmptyState
          title="No notification activity found"
          description="There are no recent notification events to show."
        />
      }
    />
  );
}
