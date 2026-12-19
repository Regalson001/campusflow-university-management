import { useState } from "react";
import { studyRooms, roomBookings } from "../library.data";
import type { StudyRoom } from "../library.types";
import StudyRoomCard from "../components/StudyRoomCard";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function StudyRoomBookingPage() {
  const [selectedRoom, setSelectedRoom] = useState<StudyRoom | null>(null);
  const [date, setDate] = useState("2026-12-18");
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("11:00");
  const [purpose, setPurpose] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedRoom) return;
    if (endTime <= startTime) {
      setMessage("End time must be later than start time.");
      return;
    }
    setMessage(`Demo booking captured for ${selectedRoom.name}. It is not a confirmed reservation.`);
  }

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="Study room booking"
        description="Choose a library room for individual or group study."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {studyRooms.map((room) => (
          <StudyRoomCard key={room.id} room={room} onBook={setSelectedRoom} />
        ))}
      </div>

      {selectedRoom && (
        <form onSubmit={submit} className="max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-900">Request: {selectedRoom.name}</h2>
          <label className="block text-sm font-semibold">Booking date
            <input required type="date" min="2026-12-17" value={date} onChange={(event) => setDate(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold">Start time
              <input required type="time" value={startTime} onChange={(event) => setStartTime(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" />
            </label>
            <label className="block text-sm font-semibold">End time
              <input required type="time" value={endTime} onChange={(event) => setEndTime(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" />
            </label>
          </div>
          <label className="block text-sm font-semibold">Purpose
            <textarea required rows={3} value={purpose} onChange={(event) => setPurpose(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 p-3 font-normal" />
          </label>
          <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Submit booking request</button>
          {message && <p role="status" className="text-sm text-indigo-700">{message}</p>}
        </form>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-slate-900">Sample room bookings</h2>
        <div className="mt-3 space-y-2">
          {roomBookings.map((booking) => (
            <p key={booking.id} className="text-sm text-slate-600">
              {booking.date} · {booking.startTime}–{booking.endTime} · {booking.studentName}
            </p>
          ))}
        </div>
      </section>
    </main>
  );
}
