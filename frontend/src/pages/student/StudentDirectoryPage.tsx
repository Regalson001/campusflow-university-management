import { useMemo, useState } from "react";
import { students } from "../student-lifecycle.data";
import StudentProfileCard from "../components/StudentProfileCard";

export default function StudentDirectoryPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(
    () =>
      students.filter((student) => {
        const text = `${student.firstName} ${student.lastName} ${student.admissionNumber}`.toLowerCase();
        return text.includes(search.toLowerCase()) && (status === "all" || student.status === status);
      }),
    [search, status],
  );

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Student directory</h1>
        <p className="mt-1 text-sm text-slate-500">Browse student records across programmes.</p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search name or admission number..."
          className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        />
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="deferred">Deferred</option>
          <option value="suspended">Suspended</option>
          <option value="graduated">Graduated</option>
          <option value="withdrawn">Withdrawn</option>
        </select>
      </div>

      <p className="text-sm text-slate-500">{filtered.length} records found</p>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((student) => <StudentProfileCard key={student.id} student={student} />)}
      </div>
    </main>
  );
}
