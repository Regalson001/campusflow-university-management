import { useState } from "react";
import { students as initialStudents } from "../student-lifecycle.data";
import type { StudentStatus } from "../student-lifecycle.types";
import StudentStatusBadge from "../components/StudentStatusBadge";

export default function StudentStatusManagementPage() {
  const [records, setRecords] = useState(initialStudents);

  function changeStatus(id: string, status: StudentStatus) {
    setRecords((current) =>
      current.map((student) => student.id === id ? { ...student, status } : student),
    );
  }

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Student status management</h1>
        <p className="mt-1 text-sm text-slate-500">Manage demonstration student lifecycle statuses.</p>
      </header>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr><th className="px-5 py-4">Student</th><th className="px-5 py-4">Admission number</th><th className="px-5 py-4">Current status</th><th className="px-5 py-4">Change status</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.map((student) => (
              <tr key={student.id}>
                <td className="px-5 py-4 font-semibold">{student.firstName} {student.lastName}</td>
                <td className="px-5 py-4 text-slate-500">{student.admissionNumber}</td>
                <td className="px-5 py-4"><StudentStatusBadge status={student.status} /></td>
                <td className="px-5 py-4">
                  <select value={student.status} onChange={(event) => changeStatus(student.id, event.target.value as StudentStatus)} className="rounded-lg border border-slate-200 px-3 py-2">
                    <option value="active">Active</option><option value="deferred">Deferred</option><option value="suspended">Suspended</option><option value="graduated">Graduated</option><option value="withdrawn">Withdrawn</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
