import { Users, MapPin, CheckCircle2, XCircle } from "lucide-react";
import type { StudyRoom } from "../library.types";

export default function StudyRoomCard({
  room,
  onBook,
}: {
  room: StudyRoom;
  onBook?: (room: StudyRoom) => void;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900">{room.name}</h3>
          <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={15} /> {room.location}
          </p>
        </div>
        {room.available ? (
          <CheckCircle2 className="text-emerald-600" size={20} />
        ) : (
          <XCircle className="text-rose-600" size={20} />
        )}
      </div>

      <p className="mt-4 flex items-center gap-2 text-sm text-slate-600">
        <Users size={16} /> Capacity: {room.capacity}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {room.facilities.map((facility) => (
          <span key={facility} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
            {facility}
          </span>
        ))}
      </div>

      <button
        disabled={!room.available}
        onClick={() => onBook?.(room)}
        className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {room.available ? "Book this room" : "Currently unavailable"}
      </button>
    </article>
  );
}
