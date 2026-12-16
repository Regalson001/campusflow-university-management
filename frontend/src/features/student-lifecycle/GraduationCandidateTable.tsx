import type { GraduationCandidate } from "../student-lifecycle.types";

export default function GraduationCandidateTable({
  candidates,
}: {
  candidates: GraduationCandidate[];
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[750px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-5 py-4">Candidate</th>
            <th className="px-5 py-4">Programme</th>
            <th className="px-5 py-4">Cohort</th>
            <th className="px-5 py-4">Credits</th>
            <th className="px-5 py-4">Clearance</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {candidates.map((candidate) => (
            <tr key={candidate.id}>
              <td className="px-5 py-4">
                <p className="font-semibold text-slate-900">
                  {candidate.studentName}
                </p>
                <p className="text-xs text-slate-500">
                  {candidate.admissionNumber}
                </p>
              </td>
              <td className="px-5 py-4 text-slate-600">{candidate.programme}</td>
              <td className="px-5 py-4 text-slate-600">{candidate.cohort}</td>
              <td className="px-5 py-4 text-slate-600">
                {candidate.creditsCompleted}/{candidate.creditsRequired}
              </td>
              <td className="px-5 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    candidate.clearance === "cleared"
                      ? "bg-emerald-50 text-emerald-700"
                      : candidate.clearance === "blocked"
                        ? "bg-rose-50 text-rose-700"
                        : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {candidate.clearance}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
