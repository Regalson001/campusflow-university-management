import { ClipboardCheck, Wrench } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import WorkOrderCard from "../components/WorkOrderCard";
import FacilityEmptyState from "../components/FacilityEmptyState";
import { demoWorkOrders } from "../facilities.data";

export default function WorkOrdersPage() {
  const active = demoWorkOrders.filter(
    (order) => order.status !== "completed" && order.status !== "rejected",
  );

  const completed = demoWorkOrders.filter(
    (order) => order.status === "completed",
  );

  return (
    <div>
      <FacilitiesPageHeader
        title="Maintenance work orders"
        description="Coordinate maintenance assignments, technician responsibilities, target dates and estimated costs."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Wrench className="text-indigo-600" size={21} />
          <p className="mt-3 text-sm text-slate-500">Total work orders</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {demoWorkOrders.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ClipboardCheck className="text-amber-600" size={21} />
          <p className="mt-3 text-sm text-slate-500">Active orders</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {active.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ClipboardCheck className="text-emerald-600" size={21} />
          <p className="mt-3 text-sm text-slate-500">Completed orders</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {completed.length}
          </p>
        </div>
      </div>

      {demoWorkOrders.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {demoWorkOrders.map((order) => (
            <WorkOrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <FacilityEmptyState
          title="No work orders"
          description="Approved maintenance requests will appear here as work orders."
        />
      )}
    </div>
  );
}
