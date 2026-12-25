import { useState } from "react";
import { BookOpen, CalendarDays, GraduationCap, Plus } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import HRStatusBadge from "../components/HRStatusBadge";
import { demoTraining } from "../hr.data";

export default function TrainingDevelopmentPage() {
  const [training, setTraining] = useState(demoTraining);

  function addDemoParticipant(id: string) {
    setTraining((current) => current.map((item) =>
      item.id === id ? { ...item, participants: item.participants + 1 } : item,
    ));
  }

  return (
    <div>
      <HRPageHeader title="Training & development" description="Manage employee learning programmes and professional development activities." action={<button onClick={() => window.alert("Training creation will be connected to the HR backend.")} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={16} /> Add programme</button>} />
      <div className="grid gap-5 md:grid-cols-2">
        {training.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><GraduationCap size={22} /></div>
              <HRStatusBadge status={item.status} />
            </div>
            <h2 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{item.provider}</p>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-2"><BookOpen size={16} /> {item.category}</p>
              <p className="flex items-center gap-2"><CalendarDays size={16} /> {item.startDate} – {item.endDate}</p>
              <p><strong>{item.participants}</strong> registered participants</p>
            </div>
            <button disabled={item.status === "completed"} onClick={() => addDemoParticipant(item.id)} className="mt-5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40">
              Add demo participant
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
