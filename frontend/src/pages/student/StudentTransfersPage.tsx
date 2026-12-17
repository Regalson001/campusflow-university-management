import { useState } from "react";
import { students, programmes } from "../student-lifecycle.data";

export default function StudentTransfersPage() {
  const [studentId, setStudentId] = useState(students[0]?.id ?? "");
  const [programmeId, setProgrammeId] = useState(programmes[0]?.id ?? "");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Transfer request recorded in this temporary demonstration only.");
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Student transfers</h1>
        <p className="mt-1 text-sm text-slate-500">Capture an internal programme transfer request.</p>
      </header>

      <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
        <label className="block text-sm font-semibold text-slate-700">
          Student
          <select value={studentId} onChange={(event) => setStudentId(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal">
            {students.map((student) => <option key={student.id} value={student.id}>{student.admissionNumber} — {student.firstName} {student.lastName}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Requested programme
          <select value={programmeId} onChange={(event) => setProgrammeId(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal">
            {programmes.map((programme) => <option key={programme.id} value={programme.id}>{programme.name}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Reason for transfer
          <textarea required value={reason} onChange={(event) => setReason(event.target.value)} rows={4} className="mt-2 w-full rounded-xl border border-slate-200 p-3 font-normal" />
        </label>
        <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Record transfer request</button>
        {message && <p role="status" className="text-sm text-emerald-700">{message}</p>}
      </form>
    </main>
  );
}
