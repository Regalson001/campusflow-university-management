import { useState, type FormEvent } from "react";
import { demoAllocations, demoHostels, demoRooms } from "../accommodation.data";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function RoomAllocationPage() {
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Demo allocation prepared. No official student room record has been changed.");
  }

  return (
    <div>
      <AccommodationSectionHeader title="Room allocations" description="Review existing allocations and prepare a new room assignment." />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={submit} className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Prepare allocation</h2>
          <label className="block text-sm font-medium">Student registration number
            <input required placeholder="e.g. CS/2026/001" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" />
          </label>
          <label className="block text-sm font-medium">Student name
            <input required placeholder="Enter student name" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" />
          </label>
          <label className="block text-sm font-medium">Hostel
            <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
              {demoHostels.map((hostel) => <option key={hostel.id} value={hostel.id}>{hostel.name}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">Room
            <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
              {demoRooms.filter((room) => room.status === "available").map((room) => <option key={room.id} value={room.id}>{room.roomNumber}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">Check-in date
            <input required type="date" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" />
          </label>
          <button className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">Prepare room allocation</button>
          {message && <p role="status" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{message}</p>}
        </form>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-5"><h2 className="font-bold text-slate-900">Current allocations</h2></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">Student</th><th className="px-4 py-3">Hostel</th><th className="px-4 py-3">Room</th><th className="px-4 py-3">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {demoAllocations.map((allocation) => (
                  <tr key={allocation.id}>
                    <td className="px-4 py-4"><p className="font-semibold">{allocation.studentName}</p><p className="text-xs text-slate-400">{allocation.studentId}</p></td>
                    <td className="px-4 py-4">{allocation.hostelName}</td>
                    <td className="px-4 py-4">{allocation.roomNumber}</td>
                    <td className="px-4 py-4"><span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">{allocation.status.replace("_", " ")}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
