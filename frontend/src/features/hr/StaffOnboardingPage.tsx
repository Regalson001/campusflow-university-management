import { useState, type FormEvent } from "react";
import { ClipboardCheck, FileCheck2, UserRoundPlus } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";

const onboardingSteps = [
  "Confirm employee identity and contact information",
  "Verify employment offer and contract",
  "Assign department and reporting manager",
  "Create institutional email and system access",
  "Issue staff identification credentials",
  "Complete workplace orientation",
  "Confirm payroll and benefits setup",
];

export default function StaffOnboardingPage() {
  const [employeeName, setEmployeeName] = useState("");
  const [completed, setCompleted] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(`Demo onboarding checklist prepared for ${employeeName}. No employee record has been created.`);
  }

  function toggleStep(step: string) {
    setCompleted((current) =>
      current.includes(step)
        ? current.filter((item) => item !== step)
        : [...current, step],
    );
  }

  return (
    <div>
      <HRSectionHeader title="Staff Onboarding" description="Coordinate the steps required when a new employee joins the institution." />

      <form onSubmit={submit} className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3"><UserRoundPlus className="text-blue-600" size={22} /><h2 className="font-bold text-slate-900">New employee onboarding</h2></div>
        <label className="mt-5 block text-sm text-slate-600">Employee full name<input required value={employeeName} onChange={(event) => setEmployeeName(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" placeholder="Enter employee name" /></label>
        <button className="mt-4 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white">Prepare demo checklist</button>
        {message && <p role="status" className="mt-3 text-sm text-blue-700">{message}</p>}
      </form>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between gap-3">
          <div><h2 className="font-bold text-slate-900">Onboarding checklist</h2><p className="mt-1 text-sm text-slate-500">Track the example onboarding tasks.</p></div>
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700"><ClipboardCheck size={22} /></div>
        </div>

        <div className="mt-5 space-y-3">
          {onboardingSteps.map((step) => (
            <label key={step} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-100 p-4 hover:bg-slate-50">
              <input type="checkbox" checked={completed.includes(step)} onChange={() => toggleStep(step)} className="h-4 w-4 accent-blue-700" />
              <span className={`flex-1 text-sm ${completed.includes(step) ? "text-slate-400 line-through" : "text-slate-700"}`}>{step}</span>
              {completed.includes(step) && <FileCheck2 size={17} className="text-emerald-600" />}
            </label>
          ))}
        </div>
        <p className="mt-4 text-sm font-semibold text-slate-700">{completed.length} of {onboardingSteps.length} checklist items completed</p>
      </section>
    </div>
  );
}
