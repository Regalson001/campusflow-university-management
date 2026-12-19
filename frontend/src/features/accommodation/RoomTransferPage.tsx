import { useState, type FormEvent } from "react";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import ApplicationStatusBadge from "../components/ApplicationStatusBadge";
import { roomTransferRequests } from "../accommodation.data";
import { hostels } from "../accommodation.data";

export default function RoomTransferPage() {
  const [destination, setDestination] = useState(hostels[2]?.name ?? "");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Demo transfer request recorded locally. No official transfer has been processed.");
  }

  return (
    <div className="mx-auto max-w-3xl">
      <AccommodationSectionHeader title="Room Transfer" description="Request a transfer to another hostel or room." />

      <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Current allocation</p>
          <p className="mt-1 font-semibold text-slate-900">Riverside Residence · Room A101</p>
        </div>
        <label className="block text-sm text-slate-600">Requested hostel
          <select value={destination} onChange={(event) => setDestination(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
            {hostels.map((hostel) => <option key={hostel.id} value={hostel.name}>{hostel.name}</option>)}
          </select>
        </label>
        <label className="block text-sm text-slate-600">Reason for transfer
          <textarea required minLength={10} value={reason} onChange={(event) => setReason(event.target.value)} rows={5} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-blue-500" placeholder="Explain why you are requesting a transfer..." />
        </label>
        <button className="w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white">Submit transfer request</button>
        {message && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
      </form>

      <section className="mt-7">
        <h2 className="mb-3 font-bold text-slate-900">Recent transfer requests</h2>
        <div className="space-y-3">
          {roomTransferRequests.map((request) => (
            <div key={request.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <div><p className="font-semibold text-slate-900">{request.id}</p><p className="mt-1 text-sm text-slate-500">{request.requestedHostel}</p></div>
              <ApplicationStatusBadge status={request.status} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
