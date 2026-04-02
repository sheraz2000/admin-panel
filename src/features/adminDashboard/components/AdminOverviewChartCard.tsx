import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardHeader } from "../../../shared/components/ui/Card";
import type { DashboardPerformancePoint } from "../types";

type AdminOverviewChartCardProps = {
  data: DashboardPerformancePoint[];
};

function formatNumber(value: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export default function AdminOverviewChartCard({
  data,
}: AdminOverviewChartCardProps) {
  const latestPoint = data[data.length - 1];

  return (
    <Card className="rounded-3xl">
      <CardHeader
        title="Platform Performance"
        subtitle="Daily active users, completed orders, and flagged items across the last 30 days."
      />

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Active Users
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {latestPoint ? formatNumber(latestPoint.activeUsers) : "-"}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">Orders</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {latestPoint ? formatNumber(latestPoint.orders) : "-"}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Flagged Items
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {latestPoint ? latestPoint.flaggedItems.toLocaleString() : "-"}
          </p>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="dashboard-users-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#93c5fd" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#93c5fd" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />
            <YAxis
              yAxisId="traffic"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickFormatter={(value) => formatNumber(Number(value))}
            />
            <YAxis
              yAxisId="flags"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "16px",
                borderColor: "#e2e8f0",
                boxShadow: "0 10px 30px rgba(15, 23, 42, 0.12)",
              }}
              formatter={(value, name) => [
                typeof value === "number"
                  ? name === "flaggedItems"
                    ? value.toLocaleString()
                    : formatNumber(value)
                  : String(value ?? "-"),
                name === "activeUsers"
                  ? "Active users"
                  : name === "orders"
                    ? "Orders"
                    : "Flagged items",
              ]}
            />
            <Area
              yAxisId="traffic"
              type="monotone"
              dataKey="activeUsers"
              stroke="#2563eb"
              strokeWidth={2.5}
              fill="url(#dashboard-users-fill)"
              dot={false}
              isAnimationActive={false}
            />
            <Line
              yAxisId="traffic"
              type="monotone"
              dataKey="orders"
              stroke="#0f766e"
              strokeWidth={2.5}
              dot={false}
              isAnimationActive={false}
            />
            <Line
              yAxisId="flags"
              type="monotone"
              dataKey="flaggedItems"
              stroke="#dc2626"
              strokeWidth={2}
              strokeDasharray="6 6"
              dot={false}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
