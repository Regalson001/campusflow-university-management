import { useState, type FormEvent } from "react";
import { demoAllocations } from "../accommodation.data";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function CheckInOutPage() {
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Demo check-in/check-out action recorded on this screen only.");
  }

  return (
    <div>
      <AccommodationSectionHeader title="Student check-in and check-out" description="Manage residential arrival and departure workflows." />

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <form onSubmit={submit} className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold">Record a residential movement</h2>
          <label className="block text-sm font-medium">Student registration number
            <input required placeholder="Student ID" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" />
          </label>
          <label className="block text-sm font-medium">Action
            <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
              <option value="check-in">Check in</option>
              <option value="check-out">Check out</option>
            </select>
          </label>
          <label className="block text-sm font-medium">Date and time
            <input required type="datetime-local" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" />
          </label>
          <label className="block text-sm font-medium">Notes
            <textarea rows={3} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" />
          </label>
          <button className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">Record movement</button>
          {message && <p role="status" className="text-sm text-emerald-700">{message}</p>}
        </form>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-5"><h2 className="font-bold">Residential allocation register</h2></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">Student</th><th className="px-4 py-3">Room</th><th className="px-4 py-3">Check-in date</th><th className="px-4 py-3">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {demoAllocations.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-4 font-medium">{item.studentName}</td>
                    <td className="px-4 py-4">{item.roomNumber}</td>
                    <td className="px-4 py-4">{item.checkInDate}</td>
                    <td className="px-4 py-4 capitalize">{item.status.replace("_", " ")}</td>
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
