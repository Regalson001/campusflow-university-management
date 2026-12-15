import { useMemo, useState } from "react";
import { Building2, Search } from "lucide-react";
import RoomAllocationCard from "../components/RoomAllocationCard";
import { demoRooms } from "../attendance.data";

export default function RoomAllocationPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const rooms = useMemo(
    () =>
      demoRooms.filter((room) => {
        const term = search.toLowerCase();

        const matchesSearch =
          room.room.toLowerCase().includes(term) ||
          room.building.toLowerCase().includes(term) ||
          room.roomType.toLowerCase().includes(term);

        const matchesStatus =
          status === "all" || room.status === status;

        return matchesSearch && matchesStatus;
      }),
    [search, status],
  );

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-indigo-600">
          <Building2 size={18} />
          <span className="text-sm font-semibold">Campus facilities</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Room Allocation
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Review teaching spaces, room capacities and facilities.
        </p>
      </div>

      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2">
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search room or building..."
            className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm"
          />
        </div>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
        >
          <option value="all">All room statuses</option>
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {rooms.map((room) => (
          <RoomAllocationCard key={room.id} room={room} />
        ))}
      </div>

      {!rooms.length && (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
          No rooms match your search.
        </div>
      )}
    </div>
  );
}
