import { useState } from "react";
import { GraduationCap, Plus, Users } from "lucide-react";
import { demoTraining } from "../hr.data";
import type { TrainingProgramme } from "../hr.types";
import HRPageHeader from "../components/HRPageHeader";

export default function StaffTrainingPage() {
  const [programmes, setProgrammes] = useState(demoTraining);
  const [title, setTitle] = useState("");
  const [provider, setProvider] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [capacity, setCapacity] = useState(30);

  function addProgramme(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (endDate < startDate) return;

    const programme: TrainingProgramme = {
      id: `TRN-${Date.now()}`,
      title,
      provider,
      startDate,
      endDate,
      participants: 0,
      capacity,
      status: "upcoming",
    };

    setProgrammes((current) => [programme, ...current]);
    setTitle("");
    setProvider("");
    setStartDate("");
    setEndDate("");
  }

  function registerParticipant(id: string) {
    setProgrammes((current) =>
      current.map((item) =>
        item.id === id && item.participants < item.capacity
          ? { ...item, participants: item.participants + 1 }
          : item,
      ),
    );
  }

  return (
    <div className="space-y-6">
      <HRPageHeader title="Staff Training & Development" description="Manage professional development programmes and employee training participation." />

      <form onSubmit={addProgramme} className="grid gap-3 rounded-2xl border bg-white p-5 md:grid-cols-2">
        <h2 className="font-bold md:col-span-2">Create training programme</h2>
        <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Programme title" className="rounded-lg border p-3 text-sm" />
        <input required value={provider} onChange={(e) => setProvider(e.target.value)} placeholder="Training provider" className="rounded-lg border p-3 text-sm" />
        <label className="text-xs text-slate-500">Start date<input required type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="mt-1 w-full rounded-lg border p-3 text-sm" /></label>
        <label className="text-xs text-slate-500">End date<input required type="date" min={startDate || undefined} value={endDate} onChange={(e) => setEndDate(e.target.value)} className="mt-1 w-full rounded-lg border p-3 text-sm" /></label>
        <input required type="number" min={1} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} placeholder="Participant capacity" className="rounded-lg border p-3 text-sm" />
        <button className="rounded-lg bg-indigo-600 p-3 text-sm font-semibold text-white"><Plus size={16} className="mr-2 inline" /> Create programme</button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {programmes.map((programme) => {
          const percent = programme.capacity ? Math.round((programme.participants / programme.capacity) * 100) : 0;
          return (
            <div key={programme.id} className="rounded-2xl border bg-white p-5">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><GraduationCap size={23} /></div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">{programme.status}</span>
              </div>
              <h2 className="mt-4 font-bold text-slate-900">{programme.title}</h2>
              <p className="mt-1 text-sm text-slate-500">{programme.provider}</p>
              <p className="mt-3 text-xs text-slate-500">{programme.startDate} – {programme.endDate}</p>
              <div className="mt-4 flex justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1"><Users size={14} /> Participants</span>
                <span>{programme.participants}/{programme.capacity}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full bg-indigo-600" style={{ width: `${percent}%` }} />
              </div>
              <button disabled={programme.participants >= programme.capacity} onClick={() => registerParticipant(programme.id)} className="mt-4 rounded-lg border px-4 py-2 text-xs font-semibold text-indigo-700 disabled:opacity-40">
                Add participant
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
