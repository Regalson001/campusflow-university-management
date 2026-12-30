import { Building2, MapPin, Users, Layers3 } from "lucide-react";
import type { CampusBuilding } from "../facilities.types";
import { FACILITY_CATEGORY_LABELS } from "../facilities.constants";
import FacilityStatusBadge from "./FacilityStatusBadge";

interface BuildingCardProps {
  building: CampusBuilding;
  onView?: (building: CampusBuilding) => void;
}

export default function BuildingCard({
  building,
  onView,
}: BuildingCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex h-28 items-center justify-center bg-gradient-to-br from-indigo-100 via-slate-100 to-blue-50">
        <Building2 size={42} className="text-indigo-400" />
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              {building.code}
            </p>
            <h3 className="mt-1 font-bold text-slate-900">{building.name}</h3>
          </div>
          <FacilityStatusBadge status={building.status} />
        </div>

        <p className="mt-2 text-xs font-medium text-indigo-600">
          {FACILITY_CATEGORY_LABELS[building.category]}
        </p>

        <div className="mt-4 space-y-2 text-sm text-slate-500">
          <p className="flex items-center gap-2">
            <MapPin size={15} /> {building.location}
          </p>
          <p className="flex items-center gap-2">
            <Users size={15} /> Capacity: {building.capacity}
          </p>
          <p className="flex items-center gap-2">
            <Layers3 size={15} /> {building.floors} floors
          </p>
        </div>

        <button
          type="button"
          onClick={() => onView?.(building)}
          className="mt-5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
        >
          View building
        </button>
      </div>
    </article>
  );
}
