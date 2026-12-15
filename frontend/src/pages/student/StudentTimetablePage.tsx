import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import TimetableCalendar from "../components/TimetableCalendar";
import { demoTimetable } from "../attendance.data";

export default function StudentTimetablePage() {
  const [group, setGroup] = useState("Year 3 - Group A");
  const [weekOffset, setWeekOffset] = useState(0);

  const classes = useMemo(
    () => demoTimetable.filter((item) => item.classGroup === group),
    [group],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600">
            <CalendarDays size={18} />
            <span className="text-sm font-semibold">Academic schedule</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            My Timetable
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            View your weekly classes, rooms and lecturers.
          </p>
        </div>

        <select
          value={group}
          onChange={(event) => setGroup(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
        >
          <option>Year 3 - Group A</option>
        </select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Weekly class schedule
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Demonstration timetable · Week {weekOffset + 1}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setWeekOffset((value) => Math.max(0, value - 1))}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
            aria-label="Previous week"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => setWeekOffset((value) => value + 1)}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
            aria-label="Next week"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <TimetableCalendar classes={classes} compact />
    </div>
  );
}
