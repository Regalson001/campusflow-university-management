import { CalendarClock, FileText } from "lucide-react";
import type { Assignment } from "@/features/academics/academic.types";
import { formatAcademicDate } from "@/features/academics/academic.utils";
import AcademicStatusBadge from "./AcademicStatusBadge";

interface Props {
  assignment: Assignment;
  onOpen?: (assignment: Assignment) => void;
}

export default function AssignmentCard({
  assignment,
  onOpen,
}: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-xl bg-blue-50 p-3 text-blue-700">
          <FileText size={21} />
        </span>

        <AcademicStatusBadge status={assignment.status} />
      </div>

      <p className="mt-4 text-xs font-semibold text-blue-700">
        {assignment.courseCode}
      </p>

      <h3 className="mt-1 font-bold text-slate-900">
        {assignment.title}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {assignment.description}
      </p>

      <div className="mt-4 flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <CalendarClock size={14} />
          Due {formatAcademicDate(assignment.dueDate)}
        </span>

        <span>{assignment.totalMarks} marks</span>
      </div>

      {onOpen && (
        <button
          type="button"
          onClick={() => onOpen(assignment)}
          className="mt-4 w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Open assignment
        </button>
      )}
    </article>
  );
}
