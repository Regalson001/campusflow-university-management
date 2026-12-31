import { Building2, Users, Layers3 } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import { demoBuildings } from "../facilities.data";

export default function FacilityUtilisationPage() {
  const totalCapacity = demoBuildings.reduce(
    (sum, building) => sum + building.capacity,
    0,
  );

  const operational = demoBuildings.filter(
    (building) => building.status === "operational",
  ).length;

  return (
    <div>
      <FacilitiesPageHeader
        title="Facility utilisation"
        description="Review registered building capacity, building availability and campus facility distribution."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Building2 className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Registered buildings</p>
          <p className="mt-1 text-2xl font-bold">{demoBuildings.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Users className="text-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">Combined listed capacity</p>
          <p className="mt-1 text-2xl font-bold">{totalCapacity.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Layers3 className="text-blue-600" />
          <p className="mt-3 text-sm text-slate-500">Operational buildings</p>
          <p className="mt-1 text-2xl font-bold">{operational}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-slate-900">Building capacity register</h2>
        <p className="mt-1 text-sm text-slate-500">
          Listed capacities are building reference figures, not live occupancy counts.
        </p>

        <div className="mt-5 space-y-5">
          {demoBuildings.map((building) => {
            const share = totalCapacity
              ? (building.capacity / totalCapacity) * 100
              : 0;

            return (
              <div key={building.id}>
                <div className="mb-2 flex flex-wrap justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-800">
                    {building.name}
                  </span>
                  <span className="text-sm text-slate-500">
                    {building.capacity} capacity
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${share}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {building.location} · {building.floors} floors
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
