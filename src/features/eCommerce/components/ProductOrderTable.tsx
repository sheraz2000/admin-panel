import Button from "../../../shared/components/ui/Button";
import EmptyState from "../../../shared/components/ui/EmptyState";
import StatusBadge from "../../../shared/components/ui/StatusBadge";
import Table, { type TableColumn } from "../../../shared/components/ui/Table";
import type { ProductOrderRow } from "../types";

type ProductOrderTableProps = {
  data: ProductOrderRow[];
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

function statusTone(status: ProductOrderRow["status"]) {
  if (status === "active") return "success";
  if (status === "low_stock") return "warning";
  if (status === "out_of_stock") return "danger";
  if (status === "processing") return "info";
  if (status === "completed") return "default";
  return "danger";
}

export default function ProductOrderTable({
  data,
}: ProductOrderTableProps) {
  const columns: TableColumn<ProductOrderRow>[] = [
    {
      key: "product",
      header: "Product",
      render: (row) => (
        <div className="min-w-[220px]">
          <p className="font-medium text-slate-900">{row.productTitle}</p>
          <p className="text-xs text-slate-500">
            {row.brandName} • {row.category}
          </p>
        </div>
      ),
    },
    {
      key: "stock",
      header: "Stock",
      align: "center",
      render: (row) => row.stock.toLocaleString(),
    },
    {
      key: "price",
      header: "Price",
      align: "right",
      render: (row) => `$${row.price.toLocaleString()}`,
    },
    {
      key: "unitsSold",
      header: "Units Sold",
      align: "center",
      render: (row) => row.unitsSold.toLocaleString(),
    },
    {
      key: "revenue",
      header: "Revenue",
      align: "right",
      render: (row) => `$${row.revenue.toLocaleString()}`,
    },
    {
      key: "linkedCampaign",
      header: "Linked Campaign",
      render: (row) => row.linkedCampaign || "—",
    },
    {
      key: "createdAt",
      header: "Created",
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
          title="No products found"
          description="There is no commerce activity to show right now."
        />
      }
    />
  );
}
