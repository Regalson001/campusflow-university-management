import { useState } from "react";
import { CheckCircle2, ClipboardList, Plus } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import HRStatusBadge from "../components/HRStatusBadge";
import { demoOnboarding } from "../hr.data";
import type { OnboardingRecord } from "../hr.types";
import { formatHRDate } from "../hr.utils";

export default function StaffOnboardingPage() {
  const [records, setRecords] = useState(demoOnboarding);

  function advance(record: OnboardingRecord) {
    setRecords((current) => current.map((item) => {
      if (item.id !== record.id) return item;
      const progress = Math.min(100, item.progress + 25);
      return {
        ...item,
        progress,
        status: progress === 100 ? "completed" : "in_progress",
      };
    }));
  }

  return (
    <div>
      <HRPageHeader
        title="Staff onboarding"
        description="Track induction, orientation and setup activities for newly recruited employees."
        action={<button onClick={() => window.alert("Create onboarding workflow after backend integration.")} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={16} /> New onboarding</button>}
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {records.map((record) => (
          <article key={record.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">{record.staffName}</h2>
                <p className="mt-1 text-sm text-slate-500">{record.position} · {record.department}</p>
              </div>
              <HRStatusBadge status={record.status} />
            </div>
            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="text-slate-500">Start date</span>
              <strong className="text-slate-800">{formatHRDate(record.startDate)}</strong>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${record.progress}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>Onboarding progress</span><strong>{record.progress}%</strong>
            </div>
            <button disabled={record.progress === 100} onClick={() => advance(record)} className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40">
              {record.progress === 100 ? <CheckCircle2 size={16} /> : <ClipboardList size={16} />}
              {record.progress === 100 ? "Completed" : "Complete next step"}
            </button>
          </article>
        ))}
      </div>
      <p className="mt-5 text-xs text-slate-500">Progress updates are temporary local demo state and will reset when the page reloads.</p>
    </div>
  );
}
