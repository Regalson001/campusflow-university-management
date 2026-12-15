import {
  CheckCircle2,
  XCircle,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import type { ExamEligibility } from "../examination.types";

interface Props {
  eligibility: ExamEligibility;
}

export default function ExamEligibilityCard({ eligibility }: Props) {
  const checks = [
    {
      label: "Fee clearance",
      passed: eligibility.feeClearance,
    },
    {
      label: "Course registration",
      passed: eligibility.registrationComplete,
    },
    {
      label: "Attendance requirement",
      passed: eligibility.attendanceRequirementMet,
    },
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
          <ShieldCheck size={22} />
        </div>
        <div>
          <h2 className="font-semibold text-slate-900">
            Examination eligibility
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {eligibility.studentId} · {eligibility.courseCode}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {checks.map((check) => (
          <div
            key={check.label}
            className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3"
          >
            <span className="text-sm text-slate-700">
              {check.label}
            </span>
            {check.passed ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 size={16} />
                Cleared
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
                <XCircle size={16} />
                Not cleared
              </span>
            )}
          </div>
        ))}
      </div>

      <div
        className={`mt-4 flex items-start gap-2 rounded-xl p-3 ${
          eligibility.eligible
            ? "bg-emerald-50 text-emerald-800"
            : "bg-amber-50 text-amber-800"
        }`}
      >
        {eligibility.eligible ? (
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
        ) : (
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
        )}
        <div>
          <p className="text-sm font-semibold">
            {eligibility.eligible
              ? "Eligible in demonstration data"
              : "Eligibility requirements not met"}
          </p>
          {eligibility.outstandingRequirements.length > 0 && (
            <ul className="mt-2 list-inside list-disc text-xs">
              {eligibility.outstandingRequirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
