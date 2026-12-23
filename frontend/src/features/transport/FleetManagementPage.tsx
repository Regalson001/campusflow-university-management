import { useState } from "react";
import TransportSectionHeader from "../components/TransportSectionHeader";
import VehicleCard from "../components/VehicleCard";
import { demoVehicles } from "../transport.data";

export default function FleetManagementPage() {
  const [filter, setFilter] = useState("all");
  const vehicles = demoVehicles.filter((vehicle) => filter === "all" || vehicle.status === filter);

  return (
    <div>
      <TransportSectionHeader title="Fleet Management" description="Monitor vehicle condition, availability and service schedules." />
      <div className="mb-6 flex flex-wrap gap-2">
        {["all", "available", "on_trip", "maintenance", "inactive"].map((status) => (
          <button key={status} onClick={() => setFilter(status)} className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize ${filter === status ? "bg-blue-700 text-white" : "border bg-white text-slate-600"}`}>
            {status.replace("_", " ")}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {vehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}
      </div>
      {!vehicles.length && <p className="rounded-xl border border-dashed p-8 text-center text-sm text-slate-500">No vehicles match this filter.</p>}
    </div>
  );
}
