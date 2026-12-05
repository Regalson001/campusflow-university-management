
import { useMemo, useState } from "react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Printer,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { timetableEntries } from "@/features/student/student.data";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const typeTone = {
  Lecture: "blue",
  Tutorial: "purple",
  Practical: "green",
} as const;

export default function StudentTimetablePage() {
  const [selectedDay, setSelectedDay] = useState("All");

  const visibleEntries = useMemo(
    () =>
      timetableEntries.filter(
        (entry) => selectedDay === "All" || entry.day === selectedDay,
      ),
    [selectedDay],
  );

  const grouped = days
    .map((day) => ({
      day,
      entries: visibleEntries.filter((entry) => entry.day === day),
    }))
    .filter((group) => group.entries.length > 0);

  function handlePrint() {
    window.print();
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge tone="blue">Academic schedule</Badge>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            My timetable
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            View your scheduled lectures, tutorials and practical sessions.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 print:hidden"
        >
          <Printer className="h-4 w-4" /> Print timetable
        </button>
      </div>

      <Card>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {["All", ...days].map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={[
                "shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition",
                selectedDay === day
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200",
              ].join(" ")}
            >
              {day}
            </button>
          ))}
        </div>
      </Card>

      {grouped.length > 0 ? (
        <div className="space-y-6">
          {grouped.map((group) => (
            <section key={group.day}>
              <div className="mb-3 flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-indigo-600" />
                <h2 className="text-sm font-bold text-slate-800">
                  {group.day}
                </h2>
                <span className="text-xs text-slate-400">
                  {group.entries.length} session(s)
                </span>
              </div>

              <div className="space-y-3">
                {group.entries
                  .slice()
                  .sort((a, b) => a.startTime.localeCompare(b.startTime))
                  .map((entry) => (
                    <Card
                      key={entry.id}
                      padding="sm"
                      className="flex flex-col gap-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex w-full shrink-0 items-center gap-3 sm:w-36">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                          <Clock3 className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-slate-900">
                            {entry.startTime}
                          </p>
                          <p className="text-xs text-slate-400">
                            to {entry.endTime}
                          </p>
                        </div>
                      </div>

                      <div className="min-w-0 flex-1 border-t border-slate-100 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone={typeTone[entry.type]}>{entry.type}</Badge>
                          <span className="text-xs font-bold text-indigo-600">
                            {entry.courseCode}
                          </span>
                        </div>
                        <h3 className="mt-2 text-sm font-bold text-slate-900">
                          {entry.courseTitle}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {entry.lecturer}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500 sm:w-40">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        {entry.room}
                      </div>
                    </Card>
                  ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <Card className="py-12 text-center">
          <CalendarDays className="mx-auto h-9 w-9 text-slate-300" />
          <p className="mt-3 font-bold text-slate-800">No sessions scheduled</p>
          <p className="mt-1 text-sm text-slate-500">
            No timetable entries are available for this day.
          </p>
        </Card>
      )}

      <p className="text-center text-xs text-slate-400">
        Sample timetable for development. Confirm official class schedules with
        your institution.
      </p>
    </div>
  );
}
