export type ProcurementStatus =
  | "draft"
  | "pending"
  | "approved"
  | "rejected"
  | "ordered"
  | "partially_received"
  | "received"
  | "cancelled";

export type SupplierStatus =
  | "active"
  | "pending"
  | "suspended"
  | "inactive";

export type TenderStatus =
  | "open"
  | "closed"
  | "under_evaluation"
  | "awarded"
  | "cancelled";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface ProcurementRequisition {
  id: string;
  title: string;
  department: string;
  requestedBy: string;
  date: string;
  requiredBy: string;
  estimatedAmount: number;
  status: ProcurementStatus;
  items: number;
  justification: string;
}

export interface ProcurementSupplier {
  id: string;
  name: string;
  registrationNumber: string;
  category: string;
  contactPerson: string;
  email: string;
  phone: string;
  location: string;
  rating: number;
  status: SupplierStatus;
}

export interface ProcurementTender {
  id: string;
  title: string;
  reference: string;
  category: string;
  publishedDate: string;
  closingDate: string;
  estimatedValue: number;
  status: TenderStatus;
  applications: number;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  supplierName: string;
  requisitionId: string;
  orderDate: string;
  expectedDelivery: string;
  totalAmount: number;
  status: ProcurementStatus;
}

export interface WarehouseItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  warehouse: string;
  quantity: number;
  minimumQuantity: number;
  unit: string;
  unitCost: number;
  supplier: string;
}

export interface GoodsReceivedNote {
  id: string;
  purchaseOrderId: string;
  supplierName: string;
  receivedDate: string;
  receivedBy: string;
  itemsReceived: number;
  status: "pending_inspection" | "accepted" | "rejected";
}

export interface StockTransfer {
  id: string;
  itemName: string;
  sku: string;
  quantity: number;
  source: string;
  destination: string;
  requestedBy: string;
  date: string;
  status: "pending" | "approved" | "completed" | "rejected";
}

export interface ProcurementContract {
  id: string;
  supplierName: string;
  title: string;
  reference: string;
  startDate: string;
  endDate: string;
  contractValue: number;
  status: "active" | "expired" | "pending" | "terminated";
}
