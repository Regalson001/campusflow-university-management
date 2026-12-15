import { useMemo, useState } from "react";
import { CalendarDays, Search } from "lucide-react";

import ExamSessionCard from "../components/ExamSessionCard";
import { demoExamSessions } from "../examination.data";

export default function ExamTimetablePage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const exams = useMemo(
    () =>
      demoExamSessions.filter((exam) => {
        const term = search.toLowerCase();

        const matchesSearch =
          exam.courseCode.toLowerCase().includes(term) ||
          exam.courseName.toLowerCase().includes(term) ||
          exam.venue.toLowerCase().includes(term);

        const matchesStatus =
          status === "all" || exam.status === status;

        return matchesSearch && matchesStatus;
      }),
    [search, status],
  );

  const sortedExams = [...exams].sort((a, b) =>
    a.examDate.localeCompare(b.examDate),
  );

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-indigo-600">
          <CalendarDays size={18} />
          <span className="text-sm font-semibold">
            Examination schedule
          </span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Examination Timetable
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Find examination dates, venues, times and allocated seats.
        </p>
      </div>

      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2">
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search course or venue..."
            className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm"
          />
        </div>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
        >
          <option value="all">All examination statuses</option>
          <option value="scheduled">Scheduled</option>
          <option value="ongoing">Ongoing</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {sortedExams.map((exam) => (
          <ExamSessionCard key={exam.id} exam={exam} />
        ))}
      </div>

      {!sortedExams.length && (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
          No examination sessions match your search.
        </div>
      )}
    </div>
  );
}
