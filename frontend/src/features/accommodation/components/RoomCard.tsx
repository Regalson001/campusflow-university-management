import { BedDouble, Users } from "lucide-react";
import type { HostelRoom } from "../accommodation.types";
import { formatAccommodationCurrency, getAvailableRoomSpaces } from "../accommodation.utils";

export default function RoomCard({ room }: { room: HostelRoom }) {
  const available = getAvailableRoomSpaces(room);

  const statusClass =
    room.status === "available"
      ? "bg-emerald-50 text-emerald-700"
      : room.status === "maintenance"
        ? "bg-amber-50 text-amber-700"
        : "bg-slate-100 text-slate-700";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <BedDouble size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Room {room.roomNumber}</h3>
            <p className="text-xs capitalize text-slate-500">{room.roomType} room</p>
          </div>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}>
          {room.status}
        </span>
      </div>

      <div className="mt-5 space-y-3 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <Users size={16} /> {room.occupied} of {room.capacity} occupants
        </p>
        <p>Floor {room.floor}</p>
        <p className="font-semibold text-slate-900">
          {formatAccommodationCurrency(room.monthlyFee)} / month
        </p>
      </div>

      <p className="mt-4 text-xs font-medium text-indigo-700">
        {available} available space{available === 1 ? "" : "s"}
      </p>
    </article>
  );
}
