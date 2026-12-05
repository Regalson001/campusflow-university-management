
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  GraduationCap,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import type { UserRole } from "@/types/auth";

interface PortalDashboardPageProps {
  role: UserRole;
}

const dashboardContent: Record<
  UserRole,
  {
    heading: string;
    description: string;
    metrics: { label: string; value: string; note: string; icon: typeof BookOpen }[];
    activities: { title: string; description: string; time: string }[];
  }
> = {
  student: {
    heading: "Your learning overview",
    description: "A quick view of your academic activities and campus life.",
    metrics: [
      { label: "Enrolled courses", value: "06", note: "Demo data", icon: BookOpen },
      { label: "Attendance", value: "94%", note: "Illustrative figure", icon: ClipboardCheck },
      { label: "Upcoming classes", value: "03", note: "Demo timetable", icon: CalendarDays },
      { label: "Fee balance", value: "—", note: "Connect finance service", icon: CreditCard },
    ],
    activities: [
      { title: "Course workspace", description: "Your registered course information will appear here.", time: "Academic" },
      { title: "Class timetable", description: "View upcoming lectures and scheduled activities.", time: "Schedule" },
      { title: "Student services", description: "Access university notices and support services.", time: "Campus" },
    ],
  },
  lecturer: {
    heading: "Teaching overview",
    description: "Manage teaching activities, course information and student engagement.",
    metrics: [
      { label: "Assigned courses", value: "04", note: "Demo data", icon: BookOpen },
      { label: "Students", value: "128", note: "Illustrative figure", icon: Users },
      { label: "Attendance tasks", value: "02", note: "Demo tasks", icon: ClipboardCheck },
      { label: "Teaching activity", value: "Active", note: "Demo status", icon: Activity },
    ],
    activities: [
      { title: "Course management", description: "Manage course materials and academic information.", time: "Teaching" },
      { title: "Attendance register", description: "Review and record attendance for your classes.", time: "Students" },
      { title: "Student communication", description: "View messages and course announcements.", time: "Communication" },
    ],
  },
  admin: {
    heading: "University operations",
    description: "A central view of academic administration and campus operations.",
    metrics: [
      { label: "Student records", value: "—", note: "Connect student service", icon: Users },
      { label: "Academic programs", value: "—", note: "Connect program service", icon: GraduationCap },
      { label: "Course catalogue", value: "—", note: "Connect course service", icon: BookOpen },
      { label: "System activity", value: "Ready", note: "Demo interface", icon: Activity },
    ],
    activities: [
      { title: "Student administration", description: "Manage student records and enrolment workflows.", time: "Administration" },
      { title: "Academic configuration", description: "Configure programs, departments and course offerings.", time: "Academics" },
      { title: "Reports and insights", description: "Review operational reports when analytics is connected.", time: "Analytics" },
    ],
  },
};

export default function PortalDashboardPage({
  role,
}: PortalDashboardPageProps) {
  const { user } = useAuth();
  const content = dashboardContent[role];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Badge tone="green" dot>Workspace active</Badge>
            <Badge tone="slate">Demo environment</Badge>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            {content.heading}, {user?.firstName ?? "there"}
          </h1>
          <p className="mt-2 text-sm text-slate-500">{content.description}</p>
        </div>
        <p className="text-xs font-medium text-slate-400">
          CampusFlow · {new Date().toLocaleDateString()}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {content.metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <Card key={metric.label} hover>
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-300" />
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

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Your workspace
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Quick access to your key university activities.
              </p>
            </div>
            <Badge tone="blue">Overview</Badge>
          </div>

          <div className="mt-6 space-y-3">
            {content.activities.map((activity) => (
              <div
                key={activity.title}
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-100 p-4"
              >
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {activity.description}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-slate-950 text-white">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-indigo-200">
            <GraduationCap className="h-5 w-5" />
          </span>
          <h2 className="mt-5 text-xl font-bold">One campus. Every possibility.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            CampusFlow brings university services together. Your available
            features depend on your role and the services configured by your
            institution.
          </p>
          <div className="mt-7 border-t border-white/10 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Signed in as
            </p>
            <p className="mt-2 text-sm font-semibold">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="mt-1 text-xs text-slate-400">{user?.email}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
