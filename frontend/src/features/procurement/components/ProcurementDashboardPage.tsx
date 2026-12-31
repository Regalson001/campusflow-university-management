import {
  ShoppingCart,
  ClipboardList,
  Truck,
  Package,
  AlertTriangle,
  FileText,
} from "lucide-react";
import ProcurementPageHeader from "../components/ProcurementPageHeader";
import ProcurementStatCard from "../components/ProcurementStatCard";
import ProcurementStatusBadge from "../components/ProcurementStatusBadge";
import {
  demoRequisitions,
  demoPurchaseOrders,
  demoWarehouseItems,
  demoTenders,
} from "../procurement.data";
import { formatProcurementKES } from "../procurement.utils";

export default function ProcurementDashboardPage() {
  const pending = demoRequisitions.filter((item) => item.status === "pending");
  const lowStock = demoWarehouseItems.filter(
    (item) => item.quantity <= item.minimumQuantity,
  );

  const procurementValue = demoPurchaseOrders.reduce(
    (total, order) => total + order.totalAmount,
    0,
  );

  return (
    <div>
      <ProcurementPageHeader
        title="Procurement dashboard"
        description="Monitor purchasing activity, supplier orders, requisitions and university stores."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ProcurementStatCard
          title="Requisitions"
          value={demoRequisitions.length}
          description="Recorded procurement requests"
          icon={<ClipboardList size={20} />}
        />
        <ProcurementStatCard
          title="Pending approvals"
          value={pending.length}
          description="Requests awaiting review"
          icon={<ShoppingCart size={20} />}
          iconClassName="bg-amber-50 text-amber-600"
        />
        <ProcurementStatCard
          title="Purchase orders"
          value={demoPurchaseOrders.length}
          description={formatProcurementKES(procurementValue)}
          icon={<Truck size={20} />}
          iconClassName="bg-blue-50 text-blue-600"
        />
        <ProcurementStatCard
          title="Stock alerts"
          value={lowStock.length}
          description="Items requiring stock attention"
          icon={<AlertTriangle size={20} />}
          iconClassName="bg-rose-50 text-rose-600"
        />
      </div>

      <div className="mt-7 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">Recent requisitions</h2>
              <p className="mt-1 text-xs text-slate-500">Latest purchasing requests</p>
            </div>
            <ClipboardList className="text-indigo-600" />
          </div>

          <div className="space-y-4">
            {demoRequisitions.slice(0, 4).map((item) => (
              <div key={item.id} className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-semibold text-slate-800">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.id} · {item.department}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold">
                    {formatProcurementKES(item.estimatedAmount)}
                  </span>
                  <ProcurementStatusBadge status={item.status} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Procurement overview</h2>
          <p className="mt-1 text-xs text-slate-500">Current sample activity</p>

          <div className="mt-5 space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">Open tenders</span>
                <strong>{demoTenders.filter((item) => item.status === "open").length}</strong>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-indigo-500" />
              </div>
            </div>
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">Warehouse products</span>
                <strong>{demoWarehouseItems.length}</strong>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-full w-4/5 rounded-full bg-emerald-500" />
              </div>
            </div>
            <div className="rounded-xl bg-amber-50 p-4">
              <div className="flex items-center gap-2 font-semibold text-amber-800">
                <AlertTriangle size={17} /> Stock attention
              </div>
              <p className="mt-1 text-sm text-amber-700">
                {lowStock.length} inventory records are at or below minimum stock.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <FileText size={17} />
              All dashboard figures are demonstration data.
            </div>
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Package className="text-indigo-600" />
          <h2 className="font-bold text-slate-900">Warehouse stock alerts</h2>
        </div>
        <div className="space-y-3">
          {lowStock.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
              <div>
                <p className="text-sm font-semibold text-slate-800">{item.name}</p>
                <p className="text-xs text-slate-500">{item.sku} · {item.warehouse}</p>
              </div>
              <span className="text-sm font-semibold text-rose-600">
                {item.quantity} / {item.minimumQuantity} {item.unit}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
