import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import { hostels } from "../accommodation.data";
import { ACCOMMODATION_STUDENT, ACCOMMODATION_SEMESTER, ROOM_TYPE_OPTIONS } from "../accommodation.constants";

export default function AccommodationApplicationPage() {
  const [hostel, setHostel] = useState(hostels[0]?.name ?? "");
  const [roomType, setRoomType] = useState("double");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <AccommodationSectionHeader title="Accommodation Application" description="Submit your residential preferences for the selected semester." />

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <CheckCircle2 className="mx-auto text-emerald-600" size={42} />
          <h2 className="mt-4 text-xl font-bold text-emerald-900">Demo application submitted</h2>
          <p className="mt-2 text-sm leading-6 text-emerald-800">Your sample application has been captured in this page's temporary state. No official application has been sent to the university.</p>
          <button onClick={() => setSubmitted(false)} className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white">Edit application</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="font-bold text-slate-900">Student details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-sm text-slate-600">Full name<input readOnly value={ACCOMMODATION_STUDENT.name} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800" /></label>
              <label className="text-sm text-slate-600">Student ID<input readOnly value={ACCOMMODATION_STUDENT.id} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800" /></label>
              <label className="text-sm text-slate-600 sm:col-span-2">Programme<input readOnly value={ACCOMMODATION_STUDENT.programme} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-800" /></label>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h2 className="font-bold text-slate-900">Accommodation preferences</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-sm text-slate-600">Preferred hostel
                <select value={hostel} onChange={(event) => setHostel(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
                  {hostels.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
                </select>
              </label>
              <label className="text-sm text-slate-600">Preferred room type
                <select value={roomType} onChange={(event) => setRoomType(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
                  {ROOM_TYPE_OPTIONS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                </select>
              </label>
              <label className="text-sm text-slate-600 sm:col-span-2">Semester
                <input readOnly value={ACCOMMODATION_SEMESTER} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3" />
              </label>
              <label className="text-sm text-slate-600 sm:col-span-2">Additional information
                <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={4} placeholder="Add any relevant accommodation information..." className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-blue-500" />
              </label>
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">This is a frontend demonstration. A real application must be submitted to the authenticated university backend and assigned an official reference number.</div>
          <button type="submit" className="w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Submit demo application</button>
        </form>
      )}
    </div>
  );
}
