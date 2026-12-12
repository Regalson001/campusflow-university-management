import { BookOpen, Clock3, GraduationCap, Users } from "lucide-react";
import { Link } from "react-router-dom";
import type { Course } from "@/features/academics/academic.types";
import AcademicStatusBadge from "./AcademicStatusBadge";

interface Props {
  course: Course;
  action?: React.ReactNode;
}

export default function CourseCard({
  course,
  action,
}: Props) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-32 items-center justify-between bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 p-5 text-white">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-100">
            {course.code}
          </p>
          <BookOpen size={30} className="mt-4 opacity-90" />
        </div>

        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
          {course.credits} Credits
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <div className="mb-2">
            <AcademicStatusBadge status={course.status} />
          </div>

          <h3 className="font-bold text-slate-900">
            {course.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm text-slate-500">
            {course.description}
          </p>
        </div>

        <div className="space-y-2 text-xs text-slate-500">
          <p className="flex items-center gap-2">
            <GraduationCap size={15} />
            {course.lecturer}
          </p>

          <p className="flex items-center gap-2">
            <Clock3 size={15} />
            {course.semester}
          </p>

          <p className="flex items-center gap-2">
            <Users size={15} />
            {course.enrolled} / {course.capacity} students
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <Link
            to={`/student/courses/${course.id}`}
            className="text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            View course
          </Link>

          {action}
        </div>
      </div>
    </article>
  );
}
