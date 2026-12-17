import { Download } from "lucide-react";
import { graduationCandidates } from "../student-lifecycle.data";
import GraduationCandidateTable from "../components/GraduationCandidateTable";
import { downloadCsv } from "../student-lifecycle.utils";

export default function GraduationCandidatesPage() {
  return (
    <main className="space-y-6 p-4 sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Graduation candidates</h1>
          <p className="mt-1 text-sm text-slate-500">Review sample candidates and their academic completion status.</p>
        </div>
        <button
          onClick={() => downloadCsv("graduation-candidates.csv", graduationCandidates.map((item) => ({
            name: item.studentName,
            admissionNumber: item.admissionNumber,
            programme: item.programme,
            cohort: item.cohort,
            clearance: item.clearance,
            creditsCompleted: item.creditsCompleted,
          })))}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
        >
          <Download size={16} /> Export CSV
        </button>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Candidates</p><p className="mt-2 text-3xl font-bold">{graduationCandidates.length}</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Cleared</p><p className="mt-2 text-3xl font-bold text-emerald-600">{graduationCandidates.filter((item) => item.clearance === "cleared").length}</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Pending clearance</p><p className="mt-2 text-3xl font-bold text-amber-600">{graduationCandidates.filter((item) => item.clearance !== "cleared").length}</p></div>
      </div>

      <GraduationCandidateTable candidates={graduationCandidates} />
    </main>
  );
}
