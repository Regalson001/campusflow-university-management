import { useMemo, useState } from "react";
import { demoHostels, demoRooms } from "../accommodation.data";
import RoomCard from "../components/RoomCard";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function RoomDirectoryPage() {
  const [hostelId, setHostelId] = useState("all");
  const [roomType, setRoomType] = useState("all");

  const rooms = useMemo(
    () =>
      demoRooms.filter((room) =>
        (hostelId === "all" || room.hostelId === hostelId) &&
        (roomType === "all" || room.roomType === roomType),
      ),
    [hostelId, roomType],
  );

  return (
    <div>
      <AccommodationSectionHeader title="Room directory" description="Review room types, occupancy and indicative accommodation fees." />

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <select value={hostelId} onChange={(event) => setHostelId(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm">
          <option value="all">All hostels</option>
          {demoHostels.map((hostel) => <option key={hostel.id} value={hostel.id}>{hostel.name}</option>)}
        </select>
        <select value={roomType} onChange={(event) => setRoomType(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm">
          <option value="all">All room types</option>
          <option value="single">Single</option>
          <option value="double">Double</option>
          <option value="triple">Triple</option>
          <option value="shared">Shared</option>
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rooms.map((room) => <RoomCard key={room.id} room={room} />)}
      </div>
      {!rooms.length && <p className="mt-5 text-center text-sm text-slate-500">No rooms found for these filters.</p>}
    </div>
  );
}
