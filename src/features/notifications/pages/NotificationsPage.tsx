import Button from "../../../shared/components/ui/Button";
import PageHeader from "../../../shared/components/ui/PageHeader";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { downloadJsonFile } from "../../../shared/lib/demoActions";
import NotificationActivityMobileList from "../components/NotificationActivityMobileList";
import NotificationActivityTable from "../components/NotificationActivityTable";
import NotificationQueueCard from "../components/NotificationQueueCard";
import NotificationsOverviewCard from "../components/NotificationsOverviewCard";
import NotificationStatusCard from "../components/NotificationStatusCard";
import {
  notificationActivityRows,
  notificationQueueJobs,
  notificationStatusCards,
  notificationsOverviewMetrics,
} from "../data/notifications.mock";

export default function NotificationsPage() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  function handleExportReport() {
    downloadJsonFile(
      "notifications-report.json",
      {
        exportedAt: new Date().toISOString(),
        metrics: notificationsOverviewMetrics,
        statusCards: notificationStatusCards,
        queueJobs: notificationQueueJobs,
        recentActivity: notificationActivityRows,
      },
      {
        successTitle: "Notifications report exported",
        successDescription:
          "Notification delivery health, queue jobs, and recent activity were downloaded.",
      },
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        subtitle="Monitor delivery health, channel mix, preference controls, queue stability, and engagement performance from one admin workspace."
        actions={<Button onClick={handleExportReport}>Export Notifications Report</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {notificationsOverviewMetrics.map((item) => (
          <NotificationsOverviewCard
            key={item.id}
            title={item.title}
            value={item.value}
            helperText={item.helperText}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {notificationStatusCards.map((item) => (
          <NotificationStatusCard key={item.id} item={item} />
        ))}
      </div>

      <NotificationQueueCard items={notificationQueueJobs} />

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Notification Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review recent social, campaign, commerce, chat, live, and loyalty
            notification events across push, in-app, and email channels.
          </p>
        </div>

        {isDesktop ? (
          <NotificationActivityTable data={notificationActivityRows} />
        ) : (
          <NotificationActivityMobileList data={notificationActivityRows} />
        )}
      </div>
    </div>
  );
}
