import {
  Building2,
  Users,
  Monitor,
  CheckCircle2,
  Wrench,
} from "lucide-react";
import type { RoomAllocation } from "../attendance.types";

interface Props {
  room: RoomAllocation;
}

const statusStyles = {
  Available: "bg-emerald-50 text-emerald-700",
  Occupied: "bg-amber-50 text-amber-700",
  Maintenance: "bg-red-50 text-red-700",
};

export default function RoomAllocationCard({ room }: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
          <Building2 size={21} />
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[room.status]}`}
        >
          {room.status}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold text-slate-900">
        {room.room}
      </h3>
      <p className="mt-1 text-sm text-slate-500">{room.building}</p>

      <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
        <span className="inline-flex items-center gap-2">
          <Users size={15} />
          {room.capacity} seats
        </span>
        <span className="inline-flex items-center gap-2">
          {room.status === "Maintenance" ? (
            <Wrench size={15} />
          ) : (
            <Monitor size={15} />
          )}
          {room.roomType}
        </span>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Facilities
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {room.facilities.map((facility) => (
            <span
              key={facility}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-600"
            >
              <CheckCircle2 size={12} />
              {facility}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
