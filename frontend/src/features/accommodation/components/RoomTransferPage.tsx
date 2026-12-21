import { useState, type FormEvent } from "react";
import { demoHostels, demoRooms } from "../accommodation.data";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function RoomTransferPage() {
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Your demo transfer request has been recorded on this screen.");
  }

  return (
    <div className="max-w-3xl">
      <AccommodationSectionHeader title="Room transfer request" description="Request a move to another room or residence." />

      <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
        <label className="block text-sm font-medium">
          Current room
          <select required className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
            {demoRooms.filter((room) => room.occupied > 0).map((room) => <option key={room.id}>{room.roomNumber}</option>)}
          </select>
        </label>

        <label className="block text-sm font-medium">
          Preferred hostel
          <select required className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
            {demoHostels.filter((hostel) => hostel.status === "open").map((hostel) => <option key={hostel.id}>{hostel.name}</option>)}
          </select>
        </label>

        <label className="block text-sm font-medium">
          Reason for transfer
          <textarea required rows={5} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" placeholder="Explain why you are requesting a transfer..." />
        </label>

        <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Submit transfer request</button>
        {message && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
      </form>
    </div>
  );
}
