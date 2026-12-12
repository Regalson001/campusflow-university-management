import { Link } from "react-router-dom";
import { demoCourses } from "../academic.data";
import AcademicPageHeader from "@/components/shared/academics/AcademicPageHeader";
import AcademicStatusBadge from "@/components/shared/academics/AcademicStatusBadge";
import AcademicEmptyState from "@/components/shared/academics/AcademicEmptyState";

export default function LecturerCoursesPage() {
  // Demonstration lecturer assignment.
  const lecturerCourses = demoCourses.filter(
    (course) =>
      course.lecturer === "Dr. James Mwangi" ||
      course.lecturer === "Ms. Grace Wanjiku",
  );

  return (
    <div className="space-y-7">
      <AcademicPageHeader
        title="My Teaching Courses"
        description="Manage your assigned courses, monitor class sizes and access course workspaces."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Assigned courses</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {lecturerCourses.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total enrolled students</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {lecturerCourses.reduce(
              (sum, course) => sum + course.enrolled,
              0,
            )}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total course credits</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {lecturerCourses.reduce(
              (sum, course) => sum + course.credits,
              0,
            )}
          </p>
        </div>
      </div>

      {lecturerCourses.length ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {lecturerCourses.map((course) => (
            <article
              key={course.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-blue-700">
                    {course.code}
                  </p>
                  <h2 className="mt-2 text-lg font-bold text-slate-900">
                    {course.title}
                  </h2>
                </div>
                <AcademicStatusBadge status={course.status} />
              </div>

              <p className="mt-3 text-sm text-slate-500">
                {course.description}
              </p>

              <div className="mt-5">
                <div className="mb-2 flex justify-between text-xs text-slate-500">
                  <span>Class capacity</span>
                  <span>
                    {course.enrolled} / {course.capacity}
                  </span>
                </div>

                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-blue-600"
                    style={{
                      width: `${Math.min(
                        100,
                        (course.enrolled / course.capacity) * 100,
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-500">
                  {course.credits} credits · {course.semester}
                </span>

                <Link
                  to={`/lecturer/courses/${course.id}`}
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Manage course
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <AcademicEmptyState
          title="No assigned courses"
          description="Your assigned teaching units will appear here when they are available."
        />
      )}
    </div>
  );
}
