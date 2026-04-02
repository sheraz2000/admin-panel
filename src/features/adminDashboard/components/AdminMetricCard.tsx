import { useId } from "react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

import { Card } from "../../../shared/components/ui/Card";
import type { AdminMetricPoint } from "../types";

type AdminMetricCardProps = {
  title: string;
  value: string | number;
  helperText?: string;
  changeLabel?: string;
  changeTone?: "positive" | "negative" | "neutral";
  series?: AdminMetricPoint[];
  chartColor?: string;
};

function toneClasses(tone: AdminMetricCardProps["changeTone"]) {
  if (tone === "positive") return "bg-emerald-100 text-emerald-700";
  if (tone === "negative") return "bg-red-100 text-red-700";
  return "bg-slate-100 text-slate-700";
}

export default function AdminMetricCard({
  title,
  value,
  helperText,
  changeLabel,
  changeTone = "neutral",
  series = [],
  chartColor = "#2563eb",
}: AdminMetricCardProps) {
  const gradientId = useId().replace(/:/g, "");

  return (
    <Card className="rounded-3xl">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">{value}</h3>
        </div>

        {changeLabel ? (
          <span
            className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold ${toneClasses(changeTone)}`}
          >
            {changeLabel}
          </span>
        ) : null}
      </div>

      {helperText ? (
        <p className="mt-2 text-xs text-slate-500">{helperText}</p>
      ) : null}

      {series.length ? (
        <div className="mt-4 h-20">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={series}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColor} stopOpacity={0.28} />
                  <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="value"
                stroke={chartColor}
                strokeWidth={2.5}
                fill={`url(#${gradientId})`}
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : null}
    </Card>
  );
}
