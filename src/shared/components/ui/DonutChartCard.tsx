import type { ReactNode } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { cn } from "../../lib/cn";
import { Card, CardHeader } from "./Card";
import EmptyState from "./EmptyState";

export type DonutChartDatum = {
  id?: string;
  label: string;
  value: number;
  color: string;
  helperText?: string;
};

type DonutChartCardProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  data: DonutChartDatum[];
  centerLabel?: string;
  centerValue?: string;
  className?: string;
  chartHeight?: number;
  legendColumns?: 1 | 2;
  valueFormatter?: (value: number) => string;
  emptyStateTitle?: string;
  emptyStateDescription?: string;
};

const compactNumberFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export default function DonutChartCard({
  title,
  subtitle,
  action,
  data,
  centerLabel = "Total",
  centerValue,
  className,
  chartHeight = 240,
  legendColumns = 2,
  valueFormatter = (value) => compactNumberFormatter.format(value),
  emptyStateTitle = "No breakdown available",
  emptyStateDescription = "There is not enough data to render this chart right now.",
}: DonutChartCardProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const resolvedCenterValue =
    centerValue ?? (total > 0 ? valueFormatter(total) : "0");

  return (
    <Card className={className}>
      <CardHeader title={title} subtitle={subtitle} action={action} />

      {data.length === 0 ? (
        <EmptyState
          title={emptyStateTitle}
          description={emptyStateDescription}
          className="min-h-[260px]"
        />
      ) : (
        <div className="space-y-4">
          <div className="relative" style={{ height: chartHeight }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius="58%"
                  outerRadius="82%"
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((item) => (
                    <Cell
                      key={item.id ?? item.label}
                      fill={item.color}
                      stroke="none"
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [
                    valueFormatter(Number(value ?? 0)),
                    "Value",
                  ]}
                  contentStyle={{
                    borderRadius: 16,
                    borderColor: "#e2e8f0",
                    boxShadow: "0 12px 24px rgba(15, 23, 42, 0.08)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                {centerLabel}
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                {resolvedCenterValue}
              </p>
            </div>
          </div>

          <div
            className={cn(
              "grid gap-3",
              legendColumns === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1",
            )}
          >
            {data.map((item) => {
              const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0;

              return (
                <div
                  key={item.id ?? item.label}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <p className="text-sm font-semibold text-slate-900">
                        {item.label}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">
                      {valueFormatter(item.value)}
                    </p>
                  </div>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.helperText ?? `${percentage}% of total`}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
}
