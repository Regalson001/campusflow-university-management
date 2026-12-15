import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { TimetableClass } from "../attendance.types";

interface Props {
  conflicts: TimetableClass[];
}

export default function ScheduleConflictAlert({ conflicts }: Props) {
  if (!conflicts.length) {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
        <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-semibold">No conflicts detected</p>
          <p className="mt-1 text-xs">
            The proposed class does not overlap with the demo timetable
            for the same room, lecturer or class group.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
      <div className="flex items-start gap-3 text-amber-800">
        <AlertTriangle size={19} className="mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-semibold">
            Potential scheduling conflict
          </p>
          <p className="mt-1 text-xs">
            Review the overlapping classes before saving this schedule.
          </p>
        </div>
      </div>

      <ul className="mt-3 space-y-2">
        {conflicts.map((item) => (
          <li
            key={item.id}
            className="rounded-lg border border-amber-200 bg-white/70 p-3 text-xs text-amber-900"
          >
            <strong>{item.courseCode}</strong> — {item.courseName}
            <span className="mt-1 block">
              {item.day}, {item.startTime}–{item.endTime} · {item.room}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
