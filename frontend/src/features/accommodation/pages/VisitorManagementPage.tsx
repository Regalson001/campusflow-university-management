import { useState, type FormEvent } from "react";
import { demoVisitors } from "../accommodation.data";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function VisitorManagementPage() {
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Demo visitor entry recorded on this screen. Connect the backend for a permanent visitor log.");
  }

  return (
    <div>
      <AccommodationSectionHeader title="Visitor management" description="Register residential visitors and review visitor activity." />

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <form onSubmit={submit} className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold">Register visitor</h2>
          <input required placeholder="Visitor full name" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
          <input required placeholder="Student being visited" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
          <input required placeholder="Room number" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
          <input required placeholder="Purpose of visit" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
          <input required type="datetime-local" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
          <button className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">Register visitor</button>
          {message && <p role="status" className="text-sm text-emerald-700">{message}</p>}
        </form>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-5"><h2 className="font-bold">Visitor log</h2></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">Visitor</th><th className="px-4 py-3">Resident</th><th className="px-4 py-3">Room</th><th className="px-4 py-3">Check-in</th><th className="px-4 py-3">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {demoVisitors.map((visitor) => (
                  <tr key={visitor.id}>
                    <td className="px-4 py-4 font-medium">{visitor.visitorName}</td>
                    <td className="px-4 py-4">{visitor.studentName}</td>
                    <td className="px-4 py-4">{visitor.roomNumber}</td>
                    <td className="px-4 py-4">{visitor.checkIn}</td>
                    <td className="px-4 py-4"><span className={`rounded-full px-2 py-1 text-xs font-semibold ${visitor.status === "inside" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{visitor.status}</span></td>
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
