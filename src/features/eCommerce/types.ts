export type ECommerceMetric = {
  id: string;
  title: string;
  value: string | number;
  helperText?: string;
};

export type CommerceHealthStatus = "healthy" | "warning" | "critical";

export type CommerceStatusCardItem = {
  id: string;
  title: string;
  description: string;
  status: CommerceHealthStatus;
  totalCount: number;
  trendLabel: string;
};

export type OrderQueueItem = {
  id: string;
  orderNumber: string;
  customerName: string;
  productTitle: string;
  amount: number;
  paymentMethod: "stripe" | "paypal" | "apple_pay" | "google_pay";
  fulfillmentStatus: "pending" | "processing" | "shipped";
  createdAt: string;
  priority: "low" | "medium" | "high";
};

export type ProductOrderStatus =
  | "active"
  | "low_stock"
  | "out_of_stock"
  | "processing"
  | "completed"
  | "flagged";

export type ProductOrderRow = {
  id: string;
  productTitle: string;
  brandName: string;
  category: string;
  stock: number;
  price: number;
  unitsSold: number;
  revenue: number;
  linkedCampaign?: string;
  createdAt: string;
  status: ProductOrderStatus;
};