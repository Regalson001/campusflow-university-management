import type { AssessmentRecord } from "../examination.types";
import GradeBadge from "./GradeBadge";

interface Props {
  records: AssessmentRecord[];
  onChange: (id: string, field: keyof AssessmentRecord, value: number) => void;
}

const scoreFields = [
  { key: "catScore", label: "CAT" },
  { key: "assignmentScore", label: "Assignment" },
  { key: "practicalScore", label: "Practical" },
  { key: "examScore", label: "Exam" },
] as const;

export default function GradeEntryTable({ records, onChange }: Props) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[850px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-3">Student</th>
            {scoreFields.map((field) => (
              <th key={field.key} className="px-3 py-3">
                {field.label}
              </th>
            ))}
            <th className="px-3 py-3">Total</th>
            <th className="px-5 py-3">Grade</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {records.map((record) => (
            <tr key={record.id}>
              <td className="px-5 py-4">
                <p className="font-semibold text-slate-900">
                  {record.studentName}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {record.studentId}
                </p>
              </td>

              {scoreFields.map((field) => (
                <td key={field.key} className="px-3 py-4">
                  <input
                    type="number"
                    min={0}
                    max={field.key === "examScore" ? 40 : 20}
                    value={record[field.key]}
                    onChange={(event) =>
                      onChange(
                        record.id,
                        field.key,
                        Number(event.target.value),
                      )
                    }
                    className="w-20 rounded-lg border border-slate-200 px-2 py-2 text-center outline-none focus:border-indigo-500"
                  />
                </td>
              ))}

              <td className="px-3 py-4 font-bold text-slate-900">
                {record.totalScore}
              </td>
              <td className="px-5 py-4">
                <GradeBadge grade={record.grade} />
              </td>
            </tr>
          ))}

          {!records.length && (
            <tr>
              <td
                colSpan={7}
                className="px-5 py-12 text-center text-slate-500"
              >
                No students are available for this course.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
