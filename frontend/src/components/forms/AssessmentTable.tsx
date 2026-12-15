import { Download } from "lucide-react";
import type { AssessmentRecord } from "../examination.types";
import { exportGradesCsv } from "../examination.utils";
import { GRADE_STATUS_LABELS, GRADE_STATUS_STYLES } from "../examination.constants";
import GradeBadge from "./GradeBadge";

interface Props {
  records: AssessmentRecord[];
  showStudent?: boolean;
}

export default function AssessmentTable({
  records,
  showStudent = false,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="font-semibold text-slate-900">
            Assessment records
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {records.length} result record(s)
          </p>
        </div>

        <button
          type="button"
          onClick={() => exportGradesCsv(records)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              {showStudent && <th className="px-5 py-3">Student</th>}
              <th className="px-5 py-3">Course</th>
              <th className="px-5 py-3">CAT</th>
              <th className="px-5 py-3">Assignment</th>
              <th className="px-5 py-3">Practical</th>
              <th className="px-5 py-3">Exam</th>
              <th className="px-5 py-3">Total</th>
              <th className="px-5 py-3">Grade</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {records.map((record) => (
              <tr key={record.id} className="hover:bg-slate-50/70">
                {showStudent && (
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">
                      {record.studentName}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {record.studentId}
                    </p>
                  </td>
                )}

                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-800">
                    {record.courseCode}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {record.courseName}
                  </p>
                </td>
                <td className="px-5 py-4">{record.catScore}</td>
                <td className="px-5 py-4">{record.assignmentScore}</td>
                <td className="px-5 py-4">{record.practicalScore}</td>
                <td className="px-5 py-4">{record.examScore}</td>
                <td className="px-5 py-4 font-bold text-slate-900">
                  {record.totalScore}
                </td>
                <td className="px-5 py-4">
                  <GradeBadge grade={record.grade} />
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${GRADE_STATUS_STYLES[record.status]}`}
                  >
                    {GRADE_STATUS_LABELS[record.status]}
                  </span>
                </td>
              </tr>
            ))}

            {!records.length && (
              <tr>
                <td
                  colSpan={showStudent ? 9 : 8}
                  className="px-5 py-12 text-center text-sm text-slate-500"
                >
                  No assessment records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
