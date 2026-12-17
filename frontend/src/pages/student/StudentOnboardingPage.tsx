import { useState } from "react";

const steps = [
  "Confirm personal information",
  "Review programme allocation",
  "Read student handbook",
  "Complete finance registration",
  "Activate student portal account",
];

export default function StudentOnboardingPage() {
  const [completed, setCompleted] = useState<string[]>([]);

  function toggle(step: string) {
    setCompleted((current) =>
      current.includes(step)
        ? current.filter((item) => item !== step)
        : [...current, step],
    );
  }

  const progress = Math.round((completed.length / steps.length) * 100);

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-4 sm:p-8">
      <header>
        <p className="text-sm font-semibold text-indigo-600">NEW STUDENT JOURNEY</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Student onboarding</h1>
        <p className="mt-1 text-sm text-slate-500">Complete each stage to prepare for your first semester.</p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex justify-between text-sm">
          <span className="font-semibold text-slate-800">Onboarding progress</span>
          <span className="font-bold text-indigo-700">{progress}%</span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-slate-100">
          <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${progress}%` }} />
        </div>

        <div className="mt-6 space-y-3">
          {steps.map((step, index) => (
            <label key={step} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-100 p-4">
              <input
                type="checkbox"
                checked={completed.includes(step)}
                onChange={() => toggle(step)}
                className="h-4 w-4 accent-indigo-600"
              />
              <span className="text-sm font-medium text-slate-700">
                <span className="mr-2 text-slate-400">{String(index + 1).padStart(2, "0")}.</span>
                {step}
              </span>
            </label>
          ))}
        </div>
      </section>
      <p className="text-xs text-slate-500">
        Checklist progress is stored only in this page's temporary state.
      </p>
    </main>
  );
}
