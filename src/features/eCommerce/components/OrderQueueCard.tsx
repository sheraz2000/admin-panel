import Button from "../../../shared/components/ui/Button";
import { Card, CardHeader } from "../../../shared/components/ui/Card";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import type { OrderQueueItem } from "../types";

type OrderQueueCardProps = {
  items: OrderQueueItem[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function priorityTone(priority: OrderQueueItem["priority"]) {
  if (priority === "high") return "danger";
  if (priority === "medium") return "warning";
  return "default";
}

function paymentLabel(method: OrderQueueItem["paymentMethod"]) {
  if (method === "stripe") return "Stripe";
  if (method === "paypal") return "PayPal";
  if (method === "apple_pay") return "Apple Pay";
  return "Google Pay";
}

export default function OrderQueueCard({ items }: OrderQueueCardProps) {
  return (
    <Card className="rounded-3xl">
      <CardHeader
        title="Order Queue"
        subtitle="Recent product orders that need admin visibility and fulfillment checks."
      />

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50"
          >
            <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {item.orderNumber}
                  </h3>
                  <StatusBadge tone={priorityTone(item.priority)}>
                    {item.priority}
                  </StatusBadge>
                </div>

                <p className="mt-2 text-sm text-slate-600">
                  {item.customerName} • {item.productTitle}
                </p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                  <span>ID: {item.id}</span>
                  <span>Amount: ${item.amount.toLocaleString()}</span>
                  <span>Payment: {paymentLabel(item.paymentMethod)}</span>
                  <span>Status: {item.fulfillmentStatus}</span>
                  <span>Created: {formatDate(item.createdAt)}</span>
                </div>
              </div>

              <div className="flex shrink-0 gap-2">
                <Button size="sm" variant="outline">
                  View
                </Button>
                <Button size="sm">Process</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
