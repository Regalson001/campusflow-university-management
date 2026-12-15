import {
  CalendarDays,
  Clock3,
  MapPin,
  UserRound,
} from "lucide-react";
import type { ExamSession } from "../examination.types";
import {
  EXAM_STATUS_LABELS,
  EXAM_STATUS_STYLES,
} from "../examination.constants";
import {
  formatExamDate,
  formatExamTime,
} from "../examination.utils";

interface Props {
  exam: ExamSession;
}

export default function ExamSessionCard({ exam }: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-wide text-indigo-600">
            {exam.courseCode}
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900">
            {exam.courseName}
          </h3>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${EXAM_STATUS_STYLES[exam.status]}`}
        >
          {EXAM_STATUS_LABELS[exam.status]}
        </span>
      </div>

      <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <p className="flex items-center gap-2">
          <CalendarDays size={16} className="text-slate-400" />
          {formatExamDate(exam.examDate)}
        </p>
        <p className="flex items-center gap-2">
          <Clock3 size={16} className="text-slate-400" />
          {formatExamTime(exam.startTime)} – {formatExamTime(exam.endTime)}
        </p>
        <p className="flex items-center gap-2">
          <MapPin size={16} className="text-slate-400" />
          {exam.venue}
        </p>
        <p className="flex items-center gap-2">
          <UserRound size={16} className="text-slate-400" />
          {exam.lecturerName}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-500">
          {exam.examType} · {exam.building}
        </span>
        <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
          Seat {exam.seatNumber}
        </span>
      </div>
    </article>
  );
}
