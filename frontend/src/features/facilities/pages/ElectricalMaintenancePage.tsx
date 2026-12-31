import { Zap, AlertTriangle } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import MaintenanceRequestCard from "../components/MaintenanceRequestCard";
import FacilityEmptyState from "../components/FacilityEmptyState";
import { demoMaintenanceRequests, demoEquipment } from "../facilities.data";

export default function ElectricalMaintenancePage() {
  const requests = demoMaintenanceRequests.filter(
    (request) => request.category.toLowerCase() === "electrical",
  );

  const equipment = demoEquipment.filter(
    (item) => item.category.toLowerCase().includes("power") ||
      item.category.toLowerCase().includes("hvac"),
  );

  return (
    <div>
      <FacilitiesPageHeader
        title="Electrical maintenance"
        description="Monitor reported electrical faults and power-related equipment requiring inspection or repair."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Zap className="text-amber-600" />
          <p className="mt-3 text-sm text-slate-500">Electrical requests</p>
          <p className="mt-1 text-2xl font-bold">{requests.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <AlertTriangle className="text-rose-600" />
          <p className="mt-3 text-sm text-slate-500">Critical electrical issues</p>
          <p className="mt-1 text-2xl font-bold">
            {requests.filter((item) => item.priority === "critical").length}
          </p>
        </div>
      </div>

      <h2 className="mb-4 font-bold text-slate-900">Electrical fault reports</h2>
      {requests.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {requests.map((request) => (
            <MaintenanceRequestCard key={request.id} request={request} />
          ))}
        </div>
      ) : (
        <FacilityEmptyState title="No electrical requests recorded" />
      )}

      <h2 className="mb-4 mt-8 font-bold text-slate-900">
        Related registered equipment
      </h2>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        {equipment.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap justify-between gap-2 border-b border-slate-100 py-3 last:border-0"
          >
            <div>
              <p className="text-sm font-semibold text-slate-800">{item.name}</p>
              <p className="text-xs text-slate-500">{item.assetCode}</p>
            </div>
            <span className="text-xs capitalize text-slate-500">
              {item.status.replaceAll("_", " ")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
