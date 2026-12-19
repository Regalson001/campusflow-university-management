import { BedDouble, Users, DoorOpen } from "lucide-react";
import type { HostelRoom } from "../accommodation.types";
import { formatKES, getRoomAvailability } from "../accommodation.utils";

const statusStyles = {
  available: "bg-emerald-50 text-emerald-700",
  occupied: "bg-blue-50 text-blue-700",
  reserved: "bg-amber-50 text-amber-700",
  maintenance: "bg-rose-50 text-rose-700",
};

export default function RoomCard({ room }: { room: HostelRoom }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
          <BedDouble size={22} />
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[room.status]}`}>
          {room.status.replace("_", " ")}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold text-slate-900">Room {room.roomNumber}</h3>
      <p className="text-sm capitalize text-slate-500">{room.roomType} room · Floor {room.floor}</p>

      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2"><Users size={16} /> {room.occupied} / {room.capacity} occupants</p>
        <p className="flex items-center gap-2"><DoorOpen size={16} /> {getRoomAvailability(room)} spaces available</p>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <p className="text-xs text-slate-500">Semester rate</p>
        <p className="font-bold text-slate-900">{formatKES(room.pricePerSemester)}</p>
      </div>
    </article>
  );
}
