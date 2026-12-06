
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Users,
  Wallet,
  UserCheck,
  Clock3,
  Building2,
} from "lucide-react";
import { Link } from "react-router-dom";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  initialAdminStudents,
  initialAdminLecturers,
  initialAdminPrograms,
  adminActivities,
} from "@/features/admin/admin.data";

const summaryCards = [
  {
    title: "Total Students",
    value: "2,840",
    change: "+12.8%",
    direction: "up",
    description: "Compared with last semester",
    icon: GraduationCap,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Academic Staff",
    value: "186",
    change: "+4.2%",
    direction: "up",
    description: "Teaching and academic staff",
    icon: Users,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Active Programmes",
    value: "24",
    change: "2 pending",
    direction: "neutral",
    description: "Across all departments",
    icon: BookOpen,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Fee Collection",
    value: "KES 18.4M",
    change: "+8.6%",
    direction: "up",
    description: "Illustrative semester figure",
    icon: Wallet,
    color: "bg-amber-50 text-amber-600",
  },
];

const departmentStats = [
  { name: "Computing and Informatics", students: 735, percentage: 82 },
  { name: "Business and Economics", students: 540, percentage: 65 },
  { name: "Engineering", students: 420, percentage: 51 },
  { name: "Applied Sciences", students: 310, percentage: 38 },
];

const quickLinks = [
  {
    title: "Manage students",
    description: "Review student records and enrolment.",
    href: "/admin/students",
    icon: GraduationCap,
  },
  {
    title: "Manage lecturers",
    description: "Maintain academic staff records.",
    href: "/admin/lecturers",
    icon: UserCheck,
  },
  {
    title: "Academic programmes",
    description: "Manage programmes and departments.",
    href: "/admin/programs",
    icon: BookOpen,
  },
  {
    title: "Course catalogue",
    description: "Review course catalogue and units.",
    href: "/admin/courses",
    icon: Building2,
  },
];

export default function AdminDashboardPage() {
  const activeStudents = initialAdminStudents.filter(
    (student) => student.status === "Active",
  ).length;

  const activeLecturers = initialAdminLecturers.filter(
    (lecturer) => lecturer.status === "Active",
  ).length;

  const activePrograms = initialAdminPrograms.filter(
    (program) => program.status === "Active",
  ).length;

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            ADMINISTRATION OVERVIEW
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            University Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Monitor academic operations, people, programmes and institutional
            activity.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
          <Clock3 size={16} />
          <span>Academic year 2026/2027 · Demo data</span>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.title} padding="lg">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>
                  <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                    {item.value}
                  </p>
                </div>
                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                {item.direction === "up" ? (
                  <ArrowUpRight size={16} className="text-emerald-600" />
                ) : (
                  <ArrowDownRight size={16} className="text-amber-600" />
                )}
                <span className="text-sm font-semibold text-slate-700">
                  {item.change}
                </span>
                <span className="text-xs text-slate-400">
                  {item.description}
                </span>
              </div>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card padding="lg" className="xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Department overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Illustrative student distribution by department
              </p>
            </div>
            <Badge tone="blue">Overview</Badge>
          </div>

          <div className="mt-7 space-y-6">
            {departmentStats.map((department) => (
              <div key={department.name}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-slate-700">
                    {department.name}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {department.students.toLocaleString()}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${department.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="lg">
          <h2 className="text-lg font-bold text-slate-900">
            Operational snapshot
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Current sample record counts
          </p>

          <div className="mt-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Active students</p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {activeStudents}
                </p>
              </div>
              <GraduationCap className="text-blue-600" size={22} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Active lecturers</p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {activeLecturers}
                </p>
              </div>
              <Users className="text-purple-600" size={22} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Active programmes</p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {activePrograms}
                </p>
              </div>
              <BookOpen className="text-emerald-600" size={22} />
            </div>
          </div>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card padding="lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Quick management
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Access frequently used administration areas
              </p>
            </div>
            <Activity className="text-blue-600" size={21} />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  to={item.href}
                  className="group rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/50"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={21} className="text-blue-600" />
                    <ArrowRight
                      size={16}
                      className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                    />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </Card>

        <Card padding="lg">
          <h2 className="text-lg font-bold text-slate-900">
            Recent activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Illustrative administration activity
          </p>

          <div className="mt-5 space-y-5">
            {adminActivities.map((activity, index) => (
              <div key={activity.id} className="flex gap-3">
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Activity size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {activity.description}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {activity.time}
                  </p>
                </div>
                {index === 0 && <Badge tone="green">New</Badge>}
              </div>
            ))}
          </div>
        </Card>
      </section>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <strong>Demo environment:</strong> Dashboard totals, financial figures,
        activity entries and department distributions are illustrative. They
        must be replaced with verified institutional data before production use.
      </div>
    </div>
  );
}
