import { useMemo, useState } from "react";
import { FileText, Clock, CheckCircle2, Users } from "lucide-react";
import {
  applications as initialApplications,
  programmes,
} from "../student-lifecycle.data";
import type { AdmissionApplication } from "../student-lifecycle.types";
import LifecycleStatCard from "../components/LifecycleStatCard";
import AdmissionApplicationTable from "../components/AdmissionApplicationTable";
import { getApplicationCounts } from "../student-lifecycle.utils";

export default function AdmissionsPage() {
  const [records] = useState<AdmissionApplication[]>(initialApplications);
  const counts = useMemo(() => getApplicationCounts(records), [records]);

  return (
    <main className="space-y-6 p-4 sm:p-6 lg:p-8">
      <header>
        <p className="text-sm font-semibold text-indigo-600">STUDENT ADMINISTRATION</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Admissions</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage applications, applicant reviews and intake activity.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <LifecycleStatCard label="Applications" value={counts.total} description="All demo applications" icon={<FileText />} />
        <LifecycleStatCard label="Submitted" value={counts.submitted} description="Awaiting review" icon={<Clock />} />
        <LifecycleStatCard label="Under review" value={counts.reviewing} description="Currently being assessed" icon={<Users />} />
        <LifecycleStatCard label="Accepted" value={counts.accepted} description="Marked accepted" icon={<CheckCircle2 />} />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-slate-900">Programme intake overview</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {programmes.map((programme) => (
            <div key={programme.id} className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-bold text-indigo-600">{programme.code}</p>
              <p className="mt-2 text-sm font-semibold text-slate-800">{programme.name}</p>
              <p className="mt-2 text-xs text-slate-500">
                {programme.enrolled} enrolled · {programme.capacity} capacity
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-bold text-slate-900">Recent applications</h2>
        <AdmissionApplicationTable records={records} />
      </section>
    </main>
  );
}
