import { useState } from "react";
import { ClipboardCheck, Info, CheckCircle2 } from "lucide-react";
import AttendanceMarkingForm from "../components/AttendanceMarkingForm";

interface SavedEntry {
  id: string;
  name: string;
  studentId: string;
  status: "present" | "absent" | "late" | "excused";
}

export default function MarkAttendancePage() {
  const [savedEntries, setSavedEntries] = useState<SavedEntry[] | null>(null);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <p className="text-sm font-semibold text-indigo-600">
          Lecturer workspace
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Mark Class Attendance
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Record attendance for a scheduled class session.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-slate-500">
              Course
            </label>
            <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm">
              <option>CSC 301 — Software Engineering</option>
              <option>CSC 305 — Database Systems</option>
              <option>CSC 307 — Computer Networks</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">
              Session date
            </label>
            <input
              type="date"
              defaultValue="2026-12-14"
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">
              Class start time
            </label>
            <input
              type="time"
              defaultValue="08:00"
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">
              Room
            </label>
            <input
              defaultValue="Main Hall A"
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-800">
        <Info size={19} className="mt-0.5 shrink-0" />
        <p className="text-sm">
          This register uses sample student data. Saving updates the
          current page demonstration only; it does not write to a
          university database.
        </p>
      </div>

      <AttendanceMarkingForm
        onSave={(entries) => setSavedEntries(entries)}
      />

      {savedEntries && (
        <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Demo attendance saved</p>
            <p className="mt-1 text-sm">
              {savedEntries.length} student records were updated in the
              current page session.
            </p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-slate-400">
        <ClipboardCheck size={15} />
        CampusFlow attendance register demonstration
      </div>
    </div>
  );
}
