import { CalendarDays } from "lucide-react";

import Button from "../../../shared/components/ui/Button";
import DonutChartCard from "../../../shared/components/ui/DonutChartCard";
import PageHeader from "../../../shared/components/ui/PageHeader";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { downloadJsonFile } from "../../../shared/lib/demoActions";
import {
  dashboardDeviceBreakdown,
  adminMetrics,
  adminStatusCards,
  dashboardInsight,
  dashboardPerformanceSeries,
  dashboardTrafficSeries,
  dashboardVisitorBreakdown,
  disputeSnapshots,
  moderationSnapshots,
  platformHealthItems,
  recentAdminActivities,
} from "../data/adminDashboard.mock";
import AdminInsightCard from "../components/AdminInsightCard";
import AdminMetricCard from "../components/AdminMetricCard";
import AdminOverviewChartCard from "../components/AdminOverviewChartCard";
import AdminStatusCard from "../components/AdminStatusCard";
import AdminTrafficChartCard from "../components/AdminTrafficChartCard";
import DisputeSnapshotCard from "../components/DisputeSnapshotCard";
import ModerationSnapshotCard from "../components/ModerationSnapshotCard";
import PlatformHealthCard from "../components/PlatformHealthCard";
import RecentAdminActivityMobileList from "../components/RecentAdminActivityMobileList";
import RecentAdminActivityTable from "../components/RecentAdminActivityTable";

export default function AdminDashboardPage() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  function handleExportReport() {
    downloadJsonFile(
      "admin-dashboard-report.json",
      {
        exportedAt: new Date().toISOString(),
        metrics: adminMetrics,
        insight: dashboardInsight,
        performanceSeries: dashboardPerformanceSeries,
        trafficSeries: dashboardTrafficSeries,
        visitorBreakdown: dashboardVisitorBreakdown,
        deviceBreakdown: dashboardDeviceBreakdown,
        statusCards: adminStatusCards,
        moderationSnapshots,
        disputeSnapshots,
        platformHealthItems,
        recentAdminActivities,
      },
      {
        successTitle: "Dashboard report exported",
        successDescription:
          "The current dashboard metrics, charts, and activity snapshot were downloaded.",
      },
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Dashboard"
        subtitle="Track platform performance, moderation load, disputes, and operational health from one responsive admin control center."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              leftIcon={<CalendarDays className="h-4 w-4" />}
            >
              Last 30 Days
            </Button>
            <Button onClick={handleExportReport}>Export Dashboard Report</Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {adminMetrics.map((item) => (
          <AdminMetricCard
            key={item.id}
            title={item.title}
            value={item.value}
            helperText={item.helperText}
            changeLabel={item.changeLabel}
            changeTone={item.changeTone}
            series={item.series}
            chartColor={item.chartColor}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AdminOverviewChartCard data={dashboardPerformanceSeries} />
        </div>
        <AdminInsightCard item={dashboardInsight} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <AdminTrafficChartCard data={dashboardTrafficSeries} />
        <PlatformHealthCard items={platformHealthItems} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <DonutChartCard
          title="New vs Returning Visitors"
          subtitle="Session mix across first-time, repeat, reactivated, and guest traffic."
          data={dashboardVisitorBreakdown}
          centerLabel="Visitors"
          legendColumns={2}
        />
        <DonutChartCard
          title="Device Breakdown"
          subtitle="Cross-platform distribution across admin-monitored devices."
          data={dashboardDeviceBreakdown}
          centerLabel="Devices"
          legendColumns={2}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {adminStatusCards.map((item) => (
          <AdminStatusCard key={item.id} item={item} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <ModerationSnapshotCard items={moderationSnapshots} />
        <DisputeSnapshotCard items={disputeSnapshots} />
      </div>

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Admin Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review recent moderation, approvals, disputes, reviews, and platform
            alerts handled by the admin team.
          </p>
        </div>

        {isDesktop ? (
          <RecentAdminActivityTable data={recentAdminActivities} />
        ) : (
          <RecentAdminActivityMobileList data={recentAdminActivities} />
        )}
      </div>
    </div>
  );
}
