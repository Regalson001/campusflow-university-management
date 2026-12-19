import { useMemo, useState } from "react";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import RoomCard from "../components/RoomCard";
import { hostelRooms, hostels } from "../accommodation.data";

export default function RoomDirectoryPage() {
  const [hostelId, setHostelId] = useState("all");
  const [roomType, setRoomType] = useState("all");

  const filtered = useMemo(
    () => hostelRooms.filter((room) =>
      (hostelId === "all" || room.hostelId === hostelId) &&
      (roomType === "all" || room.roomType === roomType),
    ),
    [hostelId, roomType],
  );

  return (
    <div>
      <AccommodationSectionHeader title="Room Directory" description="Review room types, occupancy and indicative semester rates." />
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row">
        <select value={hostelId} onChange={(event) => setHostelId(event.target.value)} className="flex-1 rounded-xl border border-slate-200 px-3 py-3 text-sm">
          <option value="all">All hostels</option>
          {hostels.map((hostel) => <option key={hostel.id} value={hostel.id}>{hostel.name}</option>)}
        </select>
        <select value={roomType} onChange={(event) => setRoomType(event.target.value)} className="flex-1 rounded-xl border border-slate-200 px-3 py-3 text-sm">
          <option value="all">All room types</option>
          <option value="single">Single</option>
          <option value="double">Double</option>
          <option value="triple">Triple</option>
          <option value="quad">Quad</option>
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((room) => <RoomCard key={room.id} room={room} />)}
      </div>
      {filtered.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">No rooms match these filters.</p>}
    </div>
  );
}
