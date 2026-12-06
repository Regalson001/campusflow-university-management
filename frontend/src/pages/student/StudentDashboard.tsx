
import { useMemo } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  GraduationCap,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  attendanceRecords,
  invoices,
  studentCourses,
  timetableEntries,
} from "@/features/student/student.data";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);

const today = new Date();
const dayName = today.toLocaleDateString("en-US", { weekday: "long" });

export default function StudentDashboardPage() {
  const activeCourses = studentCourses.filter(
    (course) => course.status === "In progress",
  );

  const attendanceRate = useMemo(() => {
    if (!attendanceRecords.length) return 0;
    const attended = attendanceRecords.filter(
      (record) => record.status === "Present" || record.status === "Late",
    ).length;
    return Math.round((attended / attendanceRecords.length) * 100);
  }, []);

  const outstandingBalance = invoices.reduce(
    (total, invoice) => total + invoice.amount - invoice.amountPaid,
    0,
  );

  const todayClasses = timetableEntries
    .filter((entry) => entry.day === dayName)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const stats = [
    {
      label: "Active courses",
      value: activeCourses.length,
      detail: "Currently enrolled",
      icon: BookOpen,
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "Attendance rate",
      value: `${attendanceRate}%`,
      detail: "Based on sample records",
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "Outstanding balance",
      value: formatCurrency(outstandingBalance),
      detail: "Unpaid invoice amounts",
      icon: CreditCard,
      color: "text-amber-600 bg-amber-50",
    },
    {
      label: "Completed courses",
      value: studentCourses.filter((course) => course.status === "Completed").length,
      detail: "Completed in sample data",
      icon: GraduationCap,
      color: "text-violet-600 bg-violet-50",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 p-7 text-white sm:p-9">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <Badge tone="blue">Student portal</Badge>
          <p className="mt-5 text-sm font-medium text-blue-200">
            {today.toLocaleDateString("en-KE", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Welcome back!
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
            Your academic workspace is ready. Review your courses, stay on top
            of your timetable and keep track of your progress.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/student/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-blue-50"
            >
              View my courses <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/student/timetable"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <CalendarDays size={16} /> Open timetable
            </Link>
          </div>
        </div>
        <GraduationCap
          className="absolute bottom-5 right-8 hidden h-40 w-40 text-white/10 sm:block"
          strokeWidth={1}
        />
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
                </div>
                <span className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={21} />
                </span>
              </div>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                My courses
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your current learning progress
              </p>
            </div>
            <Link
              to="/student/courses"
              className="text-sm font-semibold text-blue-700 hover:text-blue-900"
            >
              View all <ArrowUpRight className="ml-1 inline" size={15} />
            </Link>
          </div>

          <div className="mt-6 space-y-5">
            {activeCourses.slice(0, 4).map((course) => (
              <div key={course.id}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-800">
                      {course.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {course.code} · {course.lecturer}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-slate-700">
                    {course.progress}%
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Today's classes
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {dayName} · Your scheduled sessions
              </p>
            </div>
            <CalendarDays className="text-blue-600" size={22} />
          </div>

          {todayClasses.length ? (
            <div className="mt-6 space-y-4">
              {todayClasses.map((entry) => (
                <div
                  key={entry.id}
                  className="flex gap-4 rounded-2xl border border-slate-100 p-4"
                >
                  <div className="flex min-w-[72px] flex-col items-center justify-center rounded-xl bg-blue-50 px-2 py-3 text-blue-700">
                    <Clock3 size={17} />
                    <span className="mt-2 text-xs font-bold">
                      {entry.startTime}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800">
                      {entry.courseTitle}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {entry.courseCode} · {entry.type}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      {entry.room}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl bg-slate-50 px-5 py-8 text-center">
              <CalendarDays className="mx-auto text-slate-400" size={28} />
              <p className="mt-3 font-semibold text-slate-700">
                No classes scheduled today
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Check your full timetable for upcoming sessions.
              </p>
            </div>
          )}

          <Link
            to="/student/timetable"
            className="mt-5 inline-flex items-center text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            View full timetable <ArrowUpRight className="ml-1" size={15} />
          </Link>
        </Card>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <TrendingUp size={21} />
            </span>
            <div>
              <h2 className="font-bold text-slate-900">Academic progress</h2>
              <p className="text-sm text-slate-500">
                Attendance across sample sessions
              </p>
            </div>
          </div>
          <div className="mt-5 flex items-end justify-between">
            <p className="text-4xl font-bold text-slate-900">
              {attendanceRate}%
            </p>
            <Badge tone={attendanceRate >= 75 ? "green" : "amber"}>
              {attendanceRate >= 75 ? "On track" : "Needs attention"}
            </Badge>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{ width: `${attendanceRate}%` }}
            />
          </div>
          <Link
            to="/student/attendance"
            className="mt-5 inline-flex text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            Review attendance <ArrowUpRight className="ml-1" size={15} />
          </Link>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <CreditCard size={21} />
            </span>
            <div>
              <h2 className="font-bold text-slate-900">Student finance</h2>
              <p className="text-sm text-slate-500">
                Account balance overview
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm text-slate-500">Outstanding balance</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {formatCurrency(outstandingBalance)}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Illustrative demo figures. No payment has been initiated.
          </p>
          <Link
            to="/student/finance"
            className="mt-5 inline-flex text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            View fee statement <ArrowUpRight className="ml-1" size={15} />
          </Link>
        </Card>
      </section>
    </div>
  );
}
