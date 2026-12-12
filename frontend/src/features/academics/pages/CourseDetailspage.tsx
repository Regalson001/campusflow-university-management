import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Users,
} from "lucide-react";
import { demoCourses, demoMaterials } from "../academic.data";
import CourseProgress from "@/components/shared/academics/CourseProgress";
import MaterialList from "@/components/shared/academics/MaterialList";
import AcademicStatusBadge from "@/components/shared/academics/AcademicStatusBadge";
import AcademicEmptyState from "@/components/shared/academics/AcademicEmptyState";

export default function CourseDetailsPage() {
  const { courseId } = useParams();

  const course = demoCourses.find(
    (item) => item.id === courseId,
  );

  if (!course) {
    return (
      <AcademicEmptyState
        title="Course not found"
        description="The requested course could not be found. Return to the course catalogue and select another course."
      />
    );
  }

  const materials = demoMaterials.filter(
    (item) => item.courseId === course.id,
  );

  return (
    <div className="space-y-7">
      <Link
        to="/student/courses"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
      >
        <ArrowLeft size={17} />
        Back to courses
      </Link>

      <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 p-6 text-white sm:p-9">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            {course.code}
          </span>
          <AcademicStatusBadge status={course.status} />
        </div>

        <h1 className="mt-5 max-w-3xl text-3xl font-bold sm:text-4xl">
          {course.title}
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100">
          {course.description}
        </p>

        <div className="mt-7 flex flex-wrap gap-6 text-sm text-blue-100">
          <span className="flex items-center gap-2">
            <GraduationCap size={17} />
            {course.lecturer}
          </span>
          <span className="flex items-center gap-2">
            <BookOpen size={17} />
            {course.credits} credits
          </span>
          <span className="flex items-center gap-2">
            <Users size={17} />
            {course.enrolled} students
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <section className="space-y-5 xl:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold text-slate-900">
              Course Overview
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {course.description}
            </p>

            {course.prerequisites &&
              course.prerequisites.length > 0 && (
                <div className="mt-5">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Prerequisites
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {course.prerequisites.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
          </div>

          <div className="space-y-4">
            <h2 className="font-bold text-slate-900">
              Course Materials
            </h2>
            <MaterialList materials={materials} />
          </div>
        </section>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-slate-900">
              Course Information
            </h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-slate-400">Department</dt>
                <dd className="mt-1 font-medium text-slate-800">
                  {course.department}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Academic year</dt>
                <dd className="mt-1 font-medium text-slate-800">
                  {course.academicYear}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Semester</dt>
                <dd className="mt-1 font-medium text-slate-800">
                  {course.semester}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Enrollment capacity</dt>
                <dd className="mt-1 font-medium text-slate-800">
                  {course.enrolled} / {course.capacity}
                </dd>
              </div>
            </dl>
          </div>

          {course.status === "enrolled" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="mb-4 font-bold text-slate-900">
                Your Progress
              </h2>
              <CourseProgress progress={course.progress} />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
