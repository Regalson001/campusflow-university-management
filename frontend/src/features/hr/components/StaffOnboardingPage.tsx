import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";

const onboardingSteps = [
  "Employment documentation received",
  "Identity and qualification verification",
  "Employment contract reviewed",
  "Staff account created",
  "Department allocation completed",
  "Orientation completed",
  "Workstation and equipment assigned",
  "Supervisor introduction completed",
];

export default function StaffOnboardingPage() {
  const [completed, setCompleted] = useState<number[]>([0, 1, 2]);

  function toggle(index: number) {
    setCompleted((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  }

  const progress = Math.round((completed.length / onboardingSteps.length) * 100);

  return (
    <div className="space-y-6">
      <HRPageHeader title="Staff Onboarding" description="Track the onboarding checklist for newly recruited university employees." />

      <div className="rounded-2xl border bg-white p-6">
        <div className="flex justify-between">
          <div><p className="font-bold text-slate-900">New employee onboarding checklist</p><p className="mt-1 text-sm text-slate-500">Demonstration onboarding record</p></div>
          <span className="text-xl font-bold text-indigo-700">{progress}%</span>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs text-slate-500">{completed.length} of {onboardingSteps.length} steps completed</p>

        <div className="mt-6 space-y-2">
          {onboardingSteps.map((step, index) => {
            const isComplete = completed.includes(index);
            return (
              <button key={step} onClick={() => toggle(index)} className="flex w-full items-center gap-3 rounded-xl border p-4 text-left hover:bg-slate-50">
                {isComplete ? <CheckCircle2 className="text-emerald-600" /> : <Circle className="text-slate-300" />}
                <span className={`text-sm font-medium ${isComplete ? "text-slate-400 line-through" : "text-slate-700"}`}>{step}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
