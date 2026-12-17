import { Download } from "lucide-react";
import { applications, alumni, programmes, students } from "../student-lifecycle.data";
import { downloadCsv } from "../student-lifecycle.utils";

export default function StudentAdministrationReportsPage() {
  const active = students.filter((student) => student.status === "active").length;
  const deferred = students.filter((student) => student.status === "deferred").length;
  const graduated = students.filter((student) => student.status === "graduated").length;

  function exportStudents() {
    downloadCsv(
      "campusflow-student-register.csv",
      students.map((student) => ({
        admissionNumber: student.admissionNumber,
        name: `${student.firstName} ${student.lastName}`,
        email: student.email,
        department: student.department,
        status: student.status,
        yearOfStudy: student.yearOfStudy,
      })),
    );
  }

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Student administration reports</h1>
          <p className="mt-1 text-sm text-slate-500">Overview of sample admissions, student records and alumni.</p>
        </div>
        <button onClick={exportStudents} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">
          <Download size={16} /> Export student register
        </button>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Applications", applications.length],
          ["Active students", active],
          ["Deferred students", deferred],
          ["Graduated students", graduated],
          ["Programmes", programmes.length],
          ["Alumni records", alumni.length],
        ].map(([label, value]) => (
          <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-slate-900">Programme capacity overview</h2>
        <div className="mt-5 space-y-5">
          {programmes.map((programme) => {
            const percentage = Math.round((programme.enrolled / programme.capacity) * 100);
            return (
              <div key={programme.id}>
                <div className="mb-2 flex justify-between gap-3 text-sm">
                  <span className="font-medium text-slate-700">{programme.name}</span>
                  <span className="text-slate-500">{programme.enrolled}/{programme.capacity}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <p className="text-xs text-slate-500">
        These figures are calculated from the included demonstration data and are not official institutional reports.
      </p>
    </main>
  );
}
