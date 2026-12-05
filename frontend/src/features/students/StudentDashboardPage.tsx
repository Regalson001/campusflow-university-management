
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { useAuth } from "@/context/AuthContext";
import {
  studentCourses,
  timetableEntries,
  invoices,
} from "@/features/student/student.data";

const currency = new Intl.NumberFormat("en-KE", {
  style: "currency",
  currency: "KES",
  maximumFractionDigits: 0,
});

export default function StudentDashboardPage() {
  const { user } = useAuth();

  const activeCourses = studentCourses.filter(
    (course) => course.status === "In progress",
  );

  const outstandingFees = invoices
    .filter((invoice) => invoice.status !== "Paid")
    .reduce((total, invoice) => total + invoice.amount, 0);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });

  const todaysClasses = timetableEntries.filter(
    (entry) => entry.day === today,
  );

  const metrics = [
    {
      label: "Enrolled courses",
      value: String(studentCourses.length).padStart(2, "0"),
      note: "Demo academic records",
      icon: BookOpen,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Active courses",
      value: String(activeCourses.length).padStart(2, "0"),
      note: "Currently in progress",
      icon: GraduationCap,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Outstanding fees",
      value: currency.format(outstandingFees),
      note: "Demo finance records",
      icon: CreditCard,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Completed courses",
      value: String(
        studentCourses.filter((course) => course.status === "Completed").length,
      ).padStart(2, "0"),
      note: "Academic progress",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge tone="green" dot>Student workspace</Badge>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Good to see you, {user?.firstName ?? "Student"}.
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Here is your academic overview and what is happening on campus.
          </p>
          <p className="mt-2 text-xs font-medium text-slate-400">
            Student number: {user?.studentNumber ?? "Demo account"}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-xs font-semibold text-slate-400">Today</p>
          <p className="mt-1 text-sm font-bold text-slate-800">
            {new Date().toLocaleDateString("en-KE", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <Card key={metric.label} hover>
              <div className="flex items-center justify-between">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${metric.color}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Overview
                </span>
              </div>
              <p className="mt-5 text-2xl font-extrabold text-slate-950">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-700">
                {metric.label}
              </p>
              <p className="mt-1 text-xs text-slate-400">{metric.note}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <Card>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                My courses
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Your current academic learning progress.
              </p>
            </div>
            <Link
              to="/student/courses"
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 space-y-5">
            {activeCourses.slice(0, 4).map((course) => (
              <div key={course.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {course.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {course.code} · {course.lecturer}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-indigo-600">
                    {course.progress}%
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Today's classes
              </h2>
              <p className="mt-1 text-xs text-slate-500">{today}</p>
            </div>
            <CalendarDays className="h-5 w-5 text-indigo-500" />
          </div>

          {todaysClasses.length > 0 ? (
            <div className="mt-6 space-y-4">
              {todaysClasses.map((entry) => (
                <div key={entry.id} className="flex gap-3">
                  <div className="w-16 shrink-0">
                    <p className="text-xs font-bold text-slate-800">
                      {entry.startTime}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {entry.endTime}
                    </p>
                  </div>
                  <div className="min-w-0 flex-1 border-l-2 border-indigo-200 pl-3">
                    <p className="text-sm font-bold text-slate-800">
                      {entry.courseTitle}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {entry.courseCode}
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                      <MapPin className="h-3 w-3" /> {entry.room}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-9 text-center">
              <CalendarDays className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-slate-700">
                No classes scheduled today
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Check your full timetable for upcoming sessions.
              </p>
            </div>
          )}

          <Link
            to="/student/timetable"
            className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
          >
            View full timetable <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Clock3 className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Academic reminder
              </h2>
              <p className="text-xs text-slate-500">Keep your learning on track</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Review your course activities regularly and check with your
            lecturers for assessment deadlines and updated learning materials.
          </p>
          <Link
            to="/student/courses"
            className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-indigo-600"
          >
            Open my courses <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <CreditCard className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Finance overview
              </h2>
              <p className="text-xs text-slate-500">Student account information</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Review your fee statement, invoice details and payment history in
            the finance section.
          </p>
          <Link
            to="/student/finance"
            className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-indigo-600"
          >
            View fee statement <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      </div>

      <p className="text-center text-[11px] text-slate-400">
        Student dashboard figures are sample records for development and
        demonstration. They are not official university records.
      </p>
    </div>
  );
}
