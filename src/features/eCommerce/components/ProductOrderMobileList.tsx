import Button from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { ProductOrderRow } from "../types";

type ProductOrderMobileListProps = {
  data: ProductOrderRow[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function statusTone(status: ProductOrderRow["status"]) {
  if (status === "active") return "success";
  if (status === "low_stock") return "warning";
  if (status === "out_of_stock") return "danger";
  if (status === "processing") return "info";
  if (status === "completed") return "default";
  return "danger";
}

export default function ProductOrderMobileList({
  data,
}: ProductOrderMobileListProps) {
  if (!data.length) {
    return (
      <EmptyState
        title="No products found"
        description="There is no commerce activity to show right now."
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
                  {row.productTitle}
                </h3>
                <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>
              </div>

              <p className="mt-1 text-sm text-slate-600">
                {row.brandName} • {row.category}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3">
            <div>
              <p className="text-xs text-slate-500">Stock</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.stock.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Price</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                ${row.price.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Units Sold</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.unitsSold.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Revenue</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                ${row.revenue.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Campaign</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {row.linkedCampaign || "—"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Created</p>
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
