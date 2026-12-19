import { useState, type FormEvent } from "react";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import MaintenanceRequestCard from "../components/MaintenanceRequestCard";
import { maintenanceRequests } from "../accommodation.data";
import { MAINTENANCE_CATEGORIES } from "../accommodation.constants";

export default function MaintenanceRequestsPage() {
  const [category, setCategory] = useState(MAINTENANCE_CATEGORIES[0]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Demo maintenance request submitted locally. Connect the backend to create a real service ticket.");
    setTitle("");
    setDescription("");
  }

  return (
    <div>
      <AccommodationSectionHeader title="Maintenance Requests" description="Report problems affecting your room or shared residential facilities." />

      <form onSubmit={submit} className="mb-7 grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2">
        <label className="text-sm text-slate-600">Issue category
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
            {MAINTENANCE_CATEGORIES.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm text-slate-600">Issue title
          <input required value={title} onChange={(event) => setTitle(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" placeholder="e.g. Broken desk lamp" />
        </label>
        <label className="text-sm text-slate-600 md:col-span-2">Description
          <textarea required minLength={10} value={description} onChange={(event) => setDescription(event.target.value)} rows={3} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" placeholder="Describe the issue and where it is occurring..." />
        </label>
        <div className="md:col-span-2">
          <button className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white">Submit maintenance request</button>
          {message && <p role="status" className="mt-3 text-sm text-emerald-700">{message}</p>}
        </div>
      </form>

      <h2 className="mb-4 text-lg font-bold text-slate-900">My maintenance requests</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        {maintenanceRequests.filter((item) => item.studentId === "CS/2026/001").map((request) => <MaintenanceRequestCard key={request.id} request={request} />)}
      </div>
    </div>
  );
}
