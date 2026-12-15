import type { CourseGrade } from "../examination.types";
import GradeBadge from "./GradeBadge";

interface Props {
  courses: CourseGrade[];
}

export default function TranscriptTable({ courses }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="font-semibold text-slate-900">
          Academic transcript
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Course results for the displayed academic period.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">Course</th>
              <th className="px-5 py-3">Credits</th>
              <th className="px-5 py-3">Score</th>
              <th className="px-5 py-3">Grade</th>
              <th className="px-5 py-3">Points</th>
              <th className="px-5 py-3">Semester</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {courses.map((course) => (
              <tr key={course.courseCode}>
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-900">
                    {course.courseCode}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {course.courseName}
                  </p>
                </td>
                <td className="px-5 py-4">{course.creditHours}</td>
                <td className="px-5 py-4 font-semibold">
                  {course.score}%
                </td>
                <td className="px-5 py-4">
                  <GradeBadge grade={course.grade} />
                </td>
                <td className="px-5 py-4">{course.gradePoints.toFixed(1)}</td>
                <td className="px-5 py-4 text-slate-600">
                  {course.semester}
                </td>
              </tr>
            ))}

            {!courses.length && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                  No published course results are available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
