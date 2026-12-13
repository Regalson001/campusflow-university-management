import { useMemo, useState } from "react";
import { demoAssignments } from "../academic.data";
import { calculateGrade } from "../academic.utils";
import AcademicPageHeader from "@/components/shared/academics/AcademicPageHeader";
import GradeBadge from "@/components/shared/academics/GradeBadge";

interface GradeEntry {
  id: string;
  student: string;
  registration: string;
  marks: number;
}

const initialGrades: GradeEntry[] = [
  {
    id: "g1",
    student: "Mary Wanjiru",
    registration: "CS/2026/001",
    marks: 86,
  },
  {
    id: "g2",
    student: "Brian Otieno",
    registration: "CS/2026/002",
    marks: 72,
  },
  {
    id: "g3",
    student: "Faith Njeri",
    registration: "CS/2026/003",
    marks: 64,
  },
  {
    id: "g4",
    student: "Daniel Kiptoo",
    registration: "CS/2026/004",
    marks: 48,
  },
];

export default function GradingPage() {
  const [grades, setGrades] = useState(initialGrades);
  const [selectedAssignment, setSelectedAssignment] =
    useState(demoAssignments[0]?.id ?? "");

  const selected = demoAssignments.find(
    (item) => item.id === selectedAssignment,
  );

  const average = useMemo(() => {
    if (!grades.length) return 0;

    return Math.round(
      grades.reduce((sum, item) => sum + item.marks, 0) /
        grades.length,
    );
  }, [grades]);

  function updateMarks(id: string, marks: number) {
    setGrades((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              marks: Math.max(
                0,
                Math.min(selected?.totalMarks ?? 100, marks),
              ),
            }
          : item,
      ),
    );
  }

  return (
    <div className="space-y-7">
      <AcademicPageHeader
        title="Assessment Grading"
        description="Review student assessment marks and preview grade classifications."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Students listed</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {grades.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Class average</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {average}%
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Assessment maximum</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {selected?.totalMarks ?? 0}
          </p>
        </div>
      </div>

      <div className="max-w-md">
        <label
          htmlFor="grading-assignment"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Select assessment
        </label>

        <select
          id="grading-assignment"
          value={selectedAssignment}
          onChange={(event) =>
            setSelectedAssignment(event.target.value)
          }
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
        >
          {demoAssignments.map((assignment) => (
            <option key={assignment.id} value={assignment.id}>
              {assignment.courseCode} — {assignment.title}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-bold text-slate-900">
            Student Marks
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Demonstration marks. Changes are held in local page state only.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Registration</th>
                <th className="px-5 py-4">Marks</th>
                <th className="px-5 py-4">Grade</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {grades.map((student) => {
                const grade = calculateGrade(
                  selected?.totalMarks
                    ? (student.marks / selected.totalMarks) * 100
                    : student.marks,
                );

                return (
                  <tr key={student.id}>
                    <td className="px-5 py-4 font-medium text-slate-900">
                      {student.student}
                    </td>
                    <td className="px-5 py-4 text-slate-500">
                      {student.registration}
                    </td>
                    <td className="px-5 py-4">
                      <input
                        type="number"
                        min={0}
                        max={selected?.totalMarks ?? 100}
                        value={student.marks}
                        onChange={(event) =>
                          updateMarks(
                            student.id,
                            Number(event.target.value),
                          )
                        }
                        className="w-24 rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-500"
                      />
                    </td>
                    <td className="px-5 py-4">
                      <GradeBadge grade={grade.grade} points={grade.points} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
