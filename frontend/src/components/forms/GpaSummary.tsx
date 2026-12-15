import { GraduationCap, BookOpen, Award } from "lucide-react";
import type { CourseGrade } from "../examination.types";
import { calculateWeightedGpa } from "../examination.utils";

interface Props {
  courses: CourseGrade[];
}

export default function GpaSummary({ courses }: Props) {
  const gpa = calculateWeightedGpa(courses);

  const totalCredits = courses.reduce(
    (sum, course) => sum + course.creditHours,
    0,
  );

  const average = courses.length
    ? (
        courses.reduce((sum, course) => sum + course.score, 0) /
        courses.length
      ).toFixed(1)
    : "0.0";

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl bg-indigo-600 p-5 text-white">
        <GraduationCap size={22} className="text-indigo-100" />
        <p className="mt-4 text-sm text-indigo-100">Semester GPA</p>
        <p className="mt-1 text-4xl font-bold">{gpa.toFixed(2)}</p>
        <p className="mt-2 text-xs text-indigo-100">
          Calculated from sample course credits
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <BookOpen size={22} className="text-emerald-600" />
        <p className="mt-4 text-sm text-slate-500">Registered credits</p>
        <p className="mt-1 text-3xl font-bold text-slate-900">
          {totalCredits}
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Credit hours in this sample
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <Award size={22} className="text-amber-600" />
        <p className="mt-4 text-sm text-slate-500">Average score</p>
        <p className="mt-1 text-3xl font-bold text-slate-900">
          {average}%
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Across displayed courses
        </p>
      </div>
    </div>
  );
}
