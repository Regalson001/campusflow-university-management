import { Truck, ShoppingBag } from "lucide-react";
import ProcurementPageHeader from "../components/ProcurementPageHeader";
import ProcurementStatusBadge from "../components/ProcurementStatusBadge";
import { demoPurchaseOrders } from "../procurement.data";
import { formatProcurementKES, formatProcurementDate } from "../procurement.utils";

export default function PurchaseOrdersPage() {
  const total = demoPurchaseOrders.reduce(
    (sum, order) => sum + order.totalAmount,
    0,
  );

  return (
    <div>
      <ProcurementPageHeader
        title="Purchase orders"
        description="Monitor sample supplier orders, delivery expectations and order values."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ShoppingBag className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Purchase orders</p>
          <p className="mt-1 text-2xl font-bold">{demoPurchaseOrders.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Truck className="text-blue-600" />
          <p className="mt-3 text-sm text-slate-500">Combined order value</p>
          <p className="mt-1 text-2xl font-bold">{formatProcurementKES(total)}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Order reference", "Supplier", "Requisition", "Order date", "Expected delivery", "Total", "Status"].map((item) => (
                <th key={item} className="px-4 py-4 font-semibold">{item}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {demoPurchaseOrders.map((order) => (
              <tr key={order.id}>
                <td className="px-4 py-4 font-semibold">{order.id}</td>
                <td className="px-4 py-4">{order.supplierName}</td>
                <td className="px-4 py-4">{order.requisitionId}</td>
                <td className="px-4 py-4">{formatProcurementDate(order.orderDate)}</td>
                <td className="px-4 py-4">{formatProcurementDate(order.expectedDelivery)}</td>
                <td className="px-4 py-4 font-semibold">{formatProcurementKES(order.totalAmount)}</td>
                <td className="px-4 py-4"><ProcurementStatusBadge status={order.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
