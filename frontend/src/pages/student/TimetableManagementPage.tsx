import { useMemo, useState } from "react";
import { CalendarCog, Plus, Save } from "lucide-react";
import type { TimetableClass } from "../attendance.types";
import { demoTimetable } from "../attendance.data";
import { WEEKDAYS } from "../attendance.constants";
import { checkTimetableConflict } from "../attendance.utils";
import ScheduleConflictAlert from "../components/ScheduleConflictAlert";
import TimetableCalendar from "../components/TimetableCalendar";

const blankClass: TimetableClass = {
  id: "NEW-CLASS",
  courseCode: "CSC 311",
  courseName: "Software Project Management",
  lecturerName: "Dr. Miriam Wanjiku",
  day: "Monday",
  startTime: "14:00",
  endTime: "16:00",
  room: "Main Hall A",
  building: "Administration Block",
  mode: "lecture",
  color: "violet",
  classGroup: "Year 3 - Group A",
};

export default function TimetableManagementPage() {
  const [classes, setClasses] = useState(demoTimetable);
  const [candidate, setCandidate] = useState(blankClass);
  const [message, setMessage] = useState("");

  const conflicts = useMemo(
    () => checkTimetableConflict(candidate, classes),
    [candidate, classes],
  );

  const update = (
    key: keyof TimetableClass,
    value: string,
  ) => {
    setCandidate((current) => ({
      ...current,
      [key]: value,
    }));
    setMessage("");
  };

  const addClass = () => {
    if (candidate.startTime >= candidate.endTime) {
      setMessage("The end time must be later than the start time.");
      return;
    }

    if (conflicts.length) {
      setMessage("Resolve the displayed scheduling conflicts first.");
      return;
    }

    const newClass = {
      ...candidate,
      id: `CLS-${Date.now()}`,
    };

    setClasses((current) => [...current, newClass]);
    setMessage("Class added to the demonstration timetable.");
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-indigo-600">
          <CalendarCog size={18} />
          <span className="text-sm font-semibold">Academic administration</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Timetable Management
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Create sample classes and review scheduling conflicts.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold text-slate-900">Add a class session</h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-xs font-semibold text-slate-500">
            Course code
            <input
              value={candidate.courseCode}
              onChange={(event) => update("courseCode", event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800"
            />
          </label>

          <label className="text-xs font-semibold text-slate-500">
            Course name
            <input
              value={candidate.courseName}
              onChange={(event) => update("courseName", event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800"
            />
          </label>

          <label className="text-xs font-semibold text-slate-500">
            Lecturer
            <input
              value={candidate.lecturerName}
              onChange={(event) => update("lecturerName", event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800"
            />
          </label>

          <label className="text-xs font-semibold text-slate-500">
            Day
            <select
              value={candidate.day}
              onChange={(event) => update("day", event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800"
            >
              {WEEKDAYS.map((day) => (
                <option key={day}>{day}</option>
              ))}
            </select>
          </label>

          <label className="text-xs font-semibold text-slate-500">
            Start time
            <input
              type="time"
              value={candidate.startTime}
              onChange={(event) => update("startTime", event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800"
            />
          </label>

          <label className="text-xs font-semibold text-slate-500">
            End time
            <input
              type="time"
              value={candidate.endTime}
              onChange={(event) => update("endTime", event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800"
            />
          </label>

          <label className="text-xs font-semibold text-slate-500">
            Room
            <input
              value={candidate.room}
              onChange={(event) => update("room", event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800"
            />
          </label>

          <label className="text-xs font-semibold text-slate-500">
            Building
            <input
              value={candidate.building}
              onChange={(event) => update("building", event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800"
            />
          </label>

          <label className="text-xs font-semibold text-slate-500">
            Class group
            <input
              value={candidate.classGroup}
              onChange={(event) => update("classGroup", event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800"
            />
          </label>
        </div>

        <div className="mt-5">
          <ScheduleConflictAlert conflicts={conflicts} />
        </div>

        {message && (
          <p className="mt-3 text-sm font-medium text-indigo-700">
            {message}
          </p>
        )}

        <button
          type="button"
          onClick={addClass}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Plus size={16} />
          Add to timetable
        </button>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Current timetable
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {classes.length} scheduled class entries
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs text-slate-500">
            <Save size={14} />
            Local demonstration state
          </span>
        </div>
        <TimetableCalendar classes={classes} />
      </section>
    </div>
  );
}
