import { Building2, MapPin, Users } from "lucide-react";
import type { Hostel } from "../accommodation.types";
import { getAvailableBeds, getOccupancyRate } from "../accommodation.utils";
import HostelStatusBadge from "./HostelStatusBadge";
import RoomOccupancyBar from "./RoomOccupancyBar";

export default function HostelCard({ hostel }: { hostel: Hostel }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <Building2 size={22} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">{hostel.name}</h3>
            <p className="text-xs text-slate-500">{hostel.code}</p>
          </div>
        </div>
        <HostelStatusBadge status={hostel.status} />
      </div>

      <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
        <MapPin size={15} /> {hostel.location}
      </p>

      <div className="my-5">
        <RoomOccupancyBar occupied={hostel.occupied} capacity={hostel.capacity} />
      </div>

      <div className="flex justify-between border-t border-slate-100 pt-4 text-sm">
        <span className="flex items-center gap-2 text-slate-500">
          <Users size={16} /> {hostel.occupied} residents
        </span>
        <span className="font-semibold text-indigo-700">
          {getAvailableBeds(hostel)} beds available
        </span>
      </div>

      <p className="mt-3 text-xs text-slate-400">
        {getOccupancyRate(hostel)}% occupied · {hostel.gender} residence
      </p>
    </article>
  );
}
