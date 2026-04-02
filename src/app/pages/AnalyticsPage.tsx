import { Activity, ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import Button from "../../shared/components/ui/Button";
import { Card, CardHeader } from "../../shared/components/ui/Card";
import DonutChartCard from "../../shared/components/ui/DonutChartCard";
import PageHeader from "../../shared/components/ui/PageHeader";
import StatusBadge from "../../shared/components/ui/StatusBadge";
import { downloadJsonFile } from "../../shared/lib/demoActions";
import { cn } from "../../shared/lib/cn";
import {
  analyticsSummaryCards,
  audienceTrendData,
  channelPerformanceData,
  deviceBreakdownData,
  moderationSlaData,
  trafficSourceData,
} from "../data/analytics.mock";

const numberFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

function getSlaTone(withinSla: number) {
  if (withinSla >= 92) return "bg-emerald-500";
  if (withinSla >= 86) return "bg-amber-500";
  return "bg-rose-500";
}

export default function AnalyticsPage() {
  const trafficMixChartData = trafficSourceData.map((item) => ({
    label: item.name,
    value: item.share,
    color: item.color,
    helperText: `${item.sessions} sessions`,
  }));

  function handleExportInsights() {
    downloadJsonFile(
      "analytics-insights.json",
      {
        exportedAt: new Date().toISOString(),
        summaryCards: analyticsSummaryCards,
        audienceTrendData,
        trafficSourceData,
        deviceBreakdownData,
        channelPerformanceData,
        moderationSlaData,
      },
      {
        successTitle: "Analytics export ready",
        successDescription:
          "Insights, traffic mix, and operational SLA data were downloaded.",
      },
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        subtitle="Review acquisition, engagement, delivery performance, and moderation throughput from one reporting surface."
        actions={
          <Button
            leftIcon={<Download className="h-4 w-4" />}
            onClick={handleExportInsights}
            variant="outline"
          >
            Export Insights
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsSummaryCards.map((item) => {
          const trendingUp = item.trend === "up";

          return (
            <Card key={item.id} className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-500">{item.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">
                    {item.value}
                  </p>
                </div>

                <StatusBadge tone={trendingUp ? "success" : "warning"}>
                  {trendingUp ? (
                    <ArrowUpRight className="mr-1 h-3.5 w-3.5" />
                  ) : (
                    <ArrowDownRight className="mr-1 h-3.5 w-3.5" />
                  )}
                  {item.delta}
                </StatusBadge>
              </div>

              <p className="text-sm leading-6 text-slate-500">{item.helperText}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.95fr)]">
        <Card>
          <CardHeader
            title="Audience and Order Trend"
            subtitle="Seven-day movement across active users and processed orders."
            action={<StatusBadge tone="info">Updated hourly</StatusBadge>}
          />

          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={audienceTrendData}>
                <defs>
                  <linearGradient id="usersGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
                <XAxis dataKey="day" stroke="#64748b" tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#64748b"
                  tickFormatter={(value: number) => numberFormatter.format(value)}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 16,
                    borderColor: "#e2e8f0",
                    boxShadow: "0 12px 24px rgba(15, 23, 42, 0.08)",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="activeUsers"
                  name="Active users"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  fill="url(#usersGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="processedOrders"
                  name="Processed orders"
                  stroke="#0f766e"
                  strokeWidth={3}
                  fillOpacity={0}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <DonutChartCard
            title="Traffic Mix"
            subtitle="Session share by highest-impact acquisition channels."
            action={
              <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                <Activity className="h-3.5 w-3.5" />
                Live split
              </div>
            }
            data={trafficMixChartData}
            centerLabel="Share"
            centerValue="100%"
            legendColumns={2}
          />
          <DonutChartCard
            title="Device Breakdown"
            subtitle="Cross-platform delivery across the highest-volume screen types."
            data={deviceBreakdownData}
            centerLabel="Devices"
            legendColumns={2}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.85fr)]">
        <Card>
          <CardHeader
            title="Channel Delivery Performance"
            subtitle="Delivered messages vs. engaged users across messaging channels."
          />

          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelPerformanceData} barGap={10}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
                <XAxis
                  dataKey="channel"
                  stroke="#64748b"
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#64748b"
                  tickFormatter={(value: number) => numberFormatter.format(value)}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 16,
                    borderColor: "#e2e8f0",
                    boxShadow: "0 12px 24px rgba(15, 23, 42, 0.08)",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="delivered"
                  name="Delivered"
                  radius={[10, 10, 0, 0]}
                  fill="#0f766e"
                />
                <Bar
                  dataKey="engaged"
                  name="Engaged"
                  radius={[10, 10, 0, 0]}
                  fill="#38bdf8"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Moderator Queue SLA"
            subtitle="Operational pressure by queue, with backlog and average handling time."
          />

          <div className="space-y-4">
            {moderationSlaData.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.queue}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Avg. handling time {item.avgHandleTime}
                    </p>
                  </div>
                  <StatusBadge tone={item.withinSla >= 90 ? "success" : "warning"}>
                    {item.withinSla}% in SLA
                  </StatusBadge>
                </div>

                <div className="mt-4 h-2 rounded-full bg-slate-200">
                  <div
                    className={cn("h-full rounded-full", getSlaTone(item.withinSla))}
                    style={{ width: `${item.withinSla}%` }}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                  <span>Open backlog</span>
                  <span className="font-semibold text-slate-900">{item.backlog}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
