import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardHeader } from "../../../shared/components/ui/Card";
import type { DashboardTrafficPoint } from "../types";

type AdminTrafficChartCardProps = {
  data: DashboardTrafficPoint[];
};

function formatNumber(value: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export default function AdminTrafficChartCard({
  data,
}: AdminTrafficChartCardProps) {
  return (
    <Card className="rounded-3xl">
      <CardHeader
        title="Module Traffic Mix"
        subtitle="Monthly volume split across users, campaigns, commerce, and support activity."
      />

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickFormatter={(value) => formatNumber(Number(value))}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "16px",
                borderColor: "#e2e8f0",
                boxShadow: "0 10px 30px rgba(15, 23, 42, 0.12)",
              }}
              formatter={(value) => [
                typeof value === "number"
                  ? value.toLocaleString()
                  : String(value ?? "-"),
                "Volume",
              ]}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="users" stackId="traffic" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            <Bar dataKey="campaigns" stackId="traffic" fill="#60a5fa" />
            <Bar dataKey="commerce" stackId="traffic" fill="#93c5fd" />
            <Bar dataKey="support" stackId="traffic" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
