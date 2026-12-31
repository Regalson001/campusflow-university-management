import { Droplets, AlertCircle } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import MaintenanceRequestCard from "../components/MaintenanceRequestCard";
import FacilityEmptyState from "../components/FacilityEmptyState";
import { demoMaintenanceRequests, demoEquipment } from "../facilities.data";

export default function PlumbingMaintenancePage() {
  const requests = demoMaintenanceRequests.filter(
    (request) => request.category.toLowerCase() === "plumbing",
  );

  const waterEquipment = demoEquipment.filter(
    (item) => item.category.toLowerCase().includes("water"),
  );

  return (
    <div>
      <FacilitiesPageHeader
        title="Plumbing maintenance"
        description="Manage water supply, drainage, plumbing faults and related maintenance operations."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Droplets className="text-blue-600" />
          <p className="mt-3 text-sm text-slate-500">Plumbing requests</p>
          <p className="mt-1 text-2xl font-bold">{requests.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <AlertCircle className="text-amber-600" />
          <p className="mt-3 text-sm text-slate-500">Water-related equipment</p>
          <p className="mt-1 text-2xl font-bold">{waterEquipment.length}</p>
        </div>
      </div>

      <h2 className="mb-4 font-bold text-slate-900">Plumbing requests</h2>
      {requests.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {requests.map((request) => (
            <MaintenanceRequestCard key={request.id} request={request} />
          ))}
        </div>
      ) : (
        <FacilityEmptyState title="No plumbing requests recorded" />
      )}

      <h2 className="mb-4 mt-8 font-bold text-slate-900">Water equipment</h2>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        {waterEquipment.length ? (
          waterEquipment.map((item) => (
            <div key={item.id} className="border-b border-slate-100 py-3 last:border-0">
              <p className="text-sm font-semibold text-slate-800">{item.name}</p>
              <p className="mt-1 text-xs text-slate-500">
                {item.buildingName} · {item.location}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-500">No water equipment registered.</p>
        )}
      </div>
    </div>
  );
}
