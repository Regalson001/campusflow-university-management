import { useState, type FormEvent } from "react";
import { demoMaintenanceRequests } from "../accommodation.data";
import type { MaintenancePriority } from "../accommodation.types";
import MaintenanceRequestCard from "../components/MaintenanceRequestCard";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function MaintenanceRequestsPage() {
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState<MaintenancePriority>("medium");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(`Demo maintenance request submitted with ${priority} priority.`);
  }

  return (
    <div>
      <AccommodationSectionHeader title="Maintenance requests" description="Report accommodation repairs and follow up on recorded issues." />

      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <form onSubmit={submit} className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Report an issue</h2>
          <input required placeholder="Room number" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
          <input required placeholder="Issue title" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
          <textarea required rows={4} placeholder="Describe the issue..." className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" />
          <select value={priority} onChange={(event) => setPriority(event.target.value as MaintenancePriority)} className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm">
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
            <option value="urgent">Urgent</option>
          </select>
          <button className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">Submit maintenance request</button>
          {message && <p role="status" className="text-sm text-emerald-700">{message}</p>}
          <p className="text-xs text-slate-400">For immediate safety risks, contact campus security or the responsible university office directly.</p>
        </form>

        <section className="space-y-3">
          <h2 className="font-bold text-slate-900">Recent requests</h2>
          {demoMaintenanceRequests.map((request) => <MaintenanceRequestCard key={request.id} request={request} />)}
        </section>
      </div>
    </div>
  );
}
