import Button from "../../../shared/components/ui/Button";
import PageHeader from "../../../shared/components/ui/PageHeader";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { downloadJsonFile } from "../../../shared/lib/demoActions";
import {
  commerceStatusCards,
  eCommerceOverviewMetrics,
  orderQueue,
  productOrderRows,
} from "../data/eCommerce.mock";
import CommerceStatusCard from "../components/CommerceStatusCard";
import ECommerceOverviewCard from "../components/ECommerceOverviewCard";
import OrderQueueCard from "../components/OrderQueueCard";
import ProductOrderMobileList from "../components/ProductOrderMobileList";
import ProductOrderTable from "../components/ProductOrderTable";

export default function ECommercePage() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  function handleExportReport() {
    downloadJsonFile(
      "commerce-report.json",
      {
        exportedAt: new Date().toISOString(),
        metrics: eCommerceOverviewMetrics,
        statusCards: commerceStatusCards,
        orderQueue,
        productOrders: productOrderRows,
      },
      {
        successTitle: "Commerce report exported",
        successDescription:
          "Commerce overview metrics, queue items, and product activity were downloaded.",
      },
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="E-Commerce"
        subtitle="Manage product listings, stock visibility, order flow, checkout signals, revenue performance, and review activity from one admin workspace."
        actions={<Button onClick={handleExportReport}>Export Commerce Report</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {eCommerceOverviewMetrics.map((item) => (
          <ECommerceOverviewCard
            key={item.id}
            title={item.title}
            value={item.value}
            helperText={item.helperText}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {commerceStatusCards.map((item) => (
          <CommerceStatusCard key={item.id} item={item} />
        ))}
      </div>

      <OrderQueueCard items={orderQueue} />

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Product & Order Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review product performance, stock status, linked campaign visibility,
            sales volume, and recent commerce activity.
          </p>
        </div>

        {isDesktop ? (
          <ProductOrderTable data={productOrderRows} />
        ) : (
          <ProductOrderMobileList data={productOrderRows} />
        )}
      </div>
    </div>
  );
}
