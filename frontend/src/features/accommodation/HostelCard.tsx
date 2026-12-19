import { MapPin, Users, BedDouble, Wifi } from "lucide-react";
import type { Hostel } from "../accommodation.types";
import { formatKES, getHostelOccupancy } from "../accommodation.utils";
import HostelStatusBadge from "./HostelStatusBadge";

export default function HostelCard({ hostel }: { hostel: Hostel }) {
  const occupancy = getHostelOccupancy(hostel);

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-800 p-6 text-white">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-blue-200">
              {hostel.code}
            </p>
            <h3 className="mt-2 text-xl font-bold">{hostel.name}</h3>
          </div>
          <HostelStatusBadge status={hostel.status} />
        </div>
        <div className="mt-5 flex items-center gap-2 text-sm text-blue-100">
          <MapPin size={15} />
          {hostel.location}
        </div>
      </div>

      <div className="space-y-4 p-5">
        <p className="text-sm leading-6 text-slate-600">{hostel.description}</p>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-slate-50 p-3">
            <Users size={17} className="text-blue-600" />
            <p className="mt-2 font-semibold text-slate-900">{hostel.occupied}/{hostel.capacity}</p>
            <p className="text-xs text-slate-500">Residents</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <BedDouble size={17} className="text-blue-600" />
            <p className="mt-2 font-semibold text-slate-900">{hostel.availableRooms}</p>
            <p className="text-xs text-slate-500">Available rooms</p>
          </div>
        </div>

        <div>
          <div className="mb-2 flex justify-between text-xs text-slate-500">
            <span>Occupancy</span>
            <span>{occupancy}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{ width: `${occupancy}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {hostel.facilities.slice(0, 4).map((facility) => (
            <span key={facility} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
              {facility === "Wi-Fi" && <Wifi size={12} />}
              {facility}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs text-slate-500">Per semester</p>
            <p className="font-bold text-slate-900">{formatKES(hostel.pricePerSemester)}</p>
          </div>
          <span className="text-xs font-semibold text-blue-700">
            {hostel.gender.toUpperCase()}
          </span>
        </div>
      </div>
    </article>
  );
}
