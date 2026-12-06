
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  lecturerCourses,
  lecturerStudents,
  initialLecturerAttendance,
} from "@/features/lecturer/lecturer.data";

export default function LecturerDashboardPage() {
  const attendance = initialLecturerAttendance;
  const presentCount = attendance.filter(
    (record) => record.status === "Present" || record.status === "Late",
  ).length;
  const attendanceRate = attendance.length
    ? Math.round((presentCount / attendance.length) * 100)
    : 0;

  const stats = [
    {
      label: "Assigned courses",
      value: lecturerCourses.length,
      detail: "Current teaching allocation",
      icon: BookOpen,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Enrolled students",
      value: lecturerStudents.length,
      detail: "Students in demo roster",
      icon: Users,
      color: "bg-violet-50 text-violet-700",
    },
    {
      label: "Attendance rate",
      value: `${attendanceRate}%`,
      detail: "Based on sample register",
      icon: ClipboardCheck,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Teaching credits",
      value: lecturerCourses.reduce((sum, course) => sum + course.credits, 0),
      detail: "Across assigned courses",
      icon: GraduationCap,
      color: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-900 p-7 text-white sm:p-9">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
        <div className="relative max-w-2xl">
          <Badge tone="blue">Lecturer workspace</Badge>
          <p className="mt-5 text-sm text-blue-200">Teaching and academic management</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Your teaching hub
          </h1>
          <p className="mt-3 text-sm leading-7 text-blue-100/80 sm:text-base">
            Manage your assigned courses, review class rosters and record
            student attendance from one workspace.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/lecturer/attendance"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-blue-50"
            >
              Take attendance <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/lecturer/courses"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              <BookOpen size={16} /> My courses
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
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{stat.value}</p>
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
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Assigned courses</h2>
              <p className="mt-1 text-sm text-slate-500">
                Your current teaching allocation
              </p>
            </div>
            <Link
              to="/lecturer/courses"
              className="text-sm font-semibold text-blue-700 hover:text-blue-900"
            >
              View all <ArrowUpRight className="ml-1 inline" size={15} />
            </Link>
          </div>

          <div className="mt-5 space-y-3">
            {lecturerCourses.map((course) => (
              <div
                key={course.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 p-4"
              >
                <div>
                  <p className="font-semibold text-slate-800">{course.title}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {course.code} · {course.department}
                  </p>
                </div>
                <Badge tone="blue">{course.students} students</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <CalendarDays size={21} />
            </span>
            <div>
              <h2 className="font-bold text-slate-900">Teaching schedule</h2>
              <p className="text-sm text-slate-500">Upcoming course sessions</p>
            </div>
          </div>
          <div className="mt-5 space-y-4">
            {lecturerCourses.map((course) => (
              <div key={course.id} className="border-l-2 border-blue-200 pl-4">
                <p className="text-sm font-semibold text-slate-800">{course.schedule}</p>
                <p className="mt-1 text-sm text-slate-600">{course.title}</p>
                <p className="mt-1 text-xs text-slate-500">{course.room}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Student management</h2>
            <p className="mt-1 text-sm text-slate-500">
              Access your class rosters and attendance register
            </p>
          </div>
          <Link
            to="/lecturer/students"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            Open student roster <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Roster records</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{lecturerStudents.length}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Attendance entries</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{attendance.length}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Attendance rate</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{attendanceRate}%</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
