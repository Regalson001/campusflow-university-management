import type { StudentRecord } from "../student-lifecycle.types";
import { getProgrammeName } from "../student-lifecycle.utils";
import { programmes } from "../student-lifecycle.data";
import StudentStatusBadge from "./StudentStatusBadge";

export default function StudentProfileCard({
  student,
}: {
  student: StudentRecord;
}) {
  const initials = `${student.firstName[0]}${student.lastName[0]}`;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-lg font-bold text-indigo-700">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-slate-900">
            {student.firstName} {student.lastName}
          </h3>
          <p className="text-sm text-slate-500">{student.admissionNumber}</p>
        </div>
        <StudentStatusBadge status={student.status} />
      </div>

      <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-slate-500">Programme</span>
          <span className="max-w-[60%] text-right font-medium text-slate-800">
            {getProgrammeName(student.programmeId, programmes)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Year of study</span>
          <span className="font-medium text-slate-800">{student.yearOfStudy}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-slate-500">Email</span>
          <span className="truncate font-medium text-slate-800">{student.email}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Phone</span>
          <span className="font-medium text-slate-800">{student.phone}</span>
        </div>
      </div>
    </article>
  );
}
