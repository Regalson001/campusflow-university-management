import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { demoHostels } from "../accommodation.data";
import { ROOM_TYPES } from "../accommodation.constants";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function AccommodationApplicationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [hostel, setHostel] = useState(demoHostels[0].id);
  const [roomType, setRoomType] = useState("double");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <AccommodationSectionHeader title="Accommodation application" description="Submit your preferred campus housing arrangement." />

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <CheckCircle2 className="mx-auto text-emerald-600" size={42} />
          <h2 className="mt-3 text-xl font-bold text-emerald-900">Application submitted</h2>
          <p className="mt-2 text-sm text-emerald-800">Your demo application has been recorded on this screen. A real application requires backend submission.</p>
          <p className="mt-4 text-sm font-semibold text-emerald-900">Reference: DEMO-ACCOM-2026</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Student registration number
              <input required defaultValue="CS/2026/001" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Full name
              <input required defaultValue="Stephen Nyarangi" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" />
            </label>
          </div>

          <label className="block text-sm font-medium text-slate-700">
            Preferred hostel
            <select value={hostel} onChange={(event) => setHostel(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
              {demoHostels.filter((item) => item.status === "open").map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Preferred room type
            <select value={roomType} onChange={(event) => setRoomType(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
              {ROOM_TYPES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Additional information
            <textarea rows={4} placeholder="Share any relevant accommodation requirements..." className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" />
          </label>

          <button className="w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700">Submit application</button>
          <p className="text-xs text-slate-400">Submitting this demo form does not create an official university accommodation application.</p>
        </form>
      )}
    </div>
  );
}
