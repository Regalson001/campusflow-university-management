import { useState } from "react";
import { students } from "../student-lifecycle.data";

export default function StudentDefermentPage() {
  const [studentId, setStudentId] = useState(students[0]?.id ?? "");
  const [semester, setSemester] = useState("Semester 1, 2027");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Student deferment</h1>
        <p className="mt-1 text-sm text-slate-500">Capture a request to temporarily pause studies.</p>
      </header>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          setMessage("Deferment request captured locally. It has not been submitted for official approval.");
        }}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6"
      >
        <label className="block text-sm font-semibold text-slate-700">
          Student
          <select value={studentId} onChange={(event) => setStudentId(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal">
            {students.map((student) => <option key={student.id} value={student.id}>{student.admissionNumber} — {student.firstName} {student.lastName}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Requested deferment period
          <input required value={semester} onChange={(event) => setSemester(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Reason
          <textarea required rows={4} value={reason} onChange={(event) => setReason(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 p-3 font-normal" />
        </label>
        <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Capture deferment request</button>
        {message && <p role="status" className="text-sm text-emerald-700">{message}</p>}
      </form>
    </main>
  );
}
