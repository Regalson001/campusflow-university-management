import { useMemo } from "react";
import { useEnrollment } from "../hooks/useEnrollment";
import { demoCourses } from "../academic.data";
import { MAX_COURSE_CREDITS } from "../academic.constants";
import AcademicPageHeader from "@/components/shared/academics/AcademicPageHeader";
import EnrollmentSummary from "@/components/shared/academics/EnrollmentSummary";
import AcademicStatusBadge from "@/components/shared/academics/AcademicStatusBadge";

export default function CourseRegistrationPage() {
  const {
    enrolledIds,
    message,
    enroll,
    withdraw,
  } = useEnrollment(demoCourses);

  const enrolledCourses = demoCourses.filter((course) =>
    enrolledIds.includes(course.id),
  );

  const availableCourses = demoCourses.filter(
    (course) =>
      !enrolledIds.includes(course.id) &&
      course.status === "available",
  );

  const totalCredits = useMemo(
    () =>
      enrolledCourses.reduce(
        (total, course) => total + course.credits,
        0,
      ),
    [enrolledCourses],
  );

  return (
    <div className="space-y-7">
      <AcademicPageHeader
        title="Course Registration"
        description="Review your registered courses and request enrollment in available academic units."
      />

      <EnrollmentSummary
        enrolled={enrolledCourses.length}
        pending={0}
        credits={totalCredits}
      />

      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
        <p className="text-sm font-semibold text-blue-900">
          Credit limit: {MAX_COURSE_CREDITS} credits
        </p>
        <p className="mt-1 text-xs text-blue-700">
          Your current registration contains {totalCredits} credits.
          Confirm the official institutional rules before submitting registration.
        </p>
      </div>

      {message && (
        <p
          role="status"
          className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700"
        >
          {message}
        </p>
      )}

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Your Registered Courses
        </h2>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {enrolledCourses.map((course) => (
            <div
              key={course.id}
              className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 last:border-0"
            >
              <div>
                <p className="text-xs font-semibold text-blue-700">
                  {course.code} · {course.credits} credits
                </p>
                <h3 className="mt-1 font-semibold text-slate-900">
                  {course.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {course.lecturer}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <AcademicStatusBadge status="enrolled" />
                <button
                  type="button"
                  onClick={() => withdraw(course.id)}
                  className="text-xs font-semibold text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Available Courses
        </h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {availableCourses.map((course) => (
            <article
              key={course.id}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-blue-700">
                    {course.code}
                  </p>
                  <h3 className="mt-1 font-bold text-slate-900">
                    {course.title}
                  </h3>
                </div>

                <AcademicStatusBadge status="available" />
              </div>

              <p className="mt-3 text-sm text-slate-500">
                {course.description}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  {course.credits} credits · {course.enrolled}/{course.capacity} enrolled
                </span>

                <button
                  type="button"
                  disabled={
                    totalCredits + course.credits >
                    MAX_COURSE_CREDITS
                  }
                  onClick={() => enroll(course)}
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  Request enrollment
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
