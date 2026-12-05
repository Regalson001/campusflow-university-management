
import { useState } from "react";
import {
  Activity,
  Bell,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  Users,
  X,
} from "lucide-react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth, getRoleHome } from "@/context/AuthContext";
import type { UserRole } from "@/types/auth";

interface PortalLayoutProps {
  role: UserRole;
}

const navigation: Record<
  UserRole,
  { label: string; path: string; icon: typeof LayoutDashboard }[]
> = {
  student: [
    { label: "Overview", path: "/student/dashboard", icon: LayoutDashboard },
    { label: "My courses", path: "/student/courses", icon: BookOpen },
    { label: "Timetable", path: "/student/timetable", icon: CalendarDays },
    { label: "Attendance", path: "/student/attendance", icon: ClipboardCheck },
    { label: "Fees & payments", path: "/student/finance", icon: CreditCard },
    { label: "Messages", path: "/student/messages", icon: MessageSquare },
  ],
  lecturer: [
    { label: "Overview", path: "/lecturer/dashboard", icon: LayoutDashboard },
    { label: "My courses", path: "/lecturer/courses", icon: BookOpen },
    { label: "Attendance", path: "/lecturer/attendance", icon: ClipboardCheck },
    { label: "Students", path: "/lecturer/students", icon: Users },
    { label: "Messages", path: "/lecturer/messages", icon: MessageSquare },
  ],
  admin: [
    { label: "Overview", path: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Students", path: "/admin/students", icon: Users },
    { label: "Academic programs", path: "/admin/programs", icon: GraduationCap },
    { label: "Courses", path: "/admin/courses", icon: BookOpen },
    { label: "Timetables", path: "/admin/timetables", icon: CalendarDays },
    { label: "Finance", path: "/admin/finance", icon: CreditCard },
    { label: "Reports", path: "/admin/reports", icon: Activity },
    { label: "Settings", path: "/admin/settings", icon: Settings },
  ],
};

const roleLabels: Record<UserRole, string> = {
  student: "Student workspace",
  lecturer: "Lecturer workspace",
  admin: "Administration",
};

export default function PortalLayout({ role }: PortalLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : "CF";

  const links = navigation[role];

  return (
    <div className="min-h-screen bg-slate-50">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white",
          "transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <Link
            to={getRoleHome(role)}
            className="flex items-center gap-3"
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
              <GraduationCap className="h-6 w-6" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-slate-950">
              Campus<span className="text-indigo-600">Flow</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-5 pb-3 pt-6">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Workspace
          </p>
          <p className="mt-2 px-3 text-sm font-semibold text-slate-700">
            {roleLabels[role]}
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-3">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path.endsWith("/dashboard")}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition",
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900",
                  ].join(" ")
                }
              >
                <Icon className="h-[18px] w-[18px]" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="rounded-2xl bg-slate-50 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-800">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="truncate text-xs text-slate-500">{user?.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-xs font-medium text-slate-400">
                CampusFlow / {roleLabels[role]}
              </p>
              <p className="text-sm font-bold text-slate-800">
                {user?.department ?? "University portal"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-100"
                aria-expanded={profileOpen}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                  {initials}
                </span>
                <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 z-50 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  <div className="border-b border-slate-100 px-3 py-2">
                    <p className="text-sm font-bold text-slate-800">
                      {user?.firstName} {user?.lastName}
                    </p>
                    <p className="truncate text-xs text-slate-500">{user?.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] px-4 py-7 sm:px-8 sm:py-9">
          <Outlet />
        </main>

        <footer className="border-t border-slate-200/70 px-4 py-5 text-center text-xs text-slate-400 sm:px-8">
          © {new Date().getFullYear()} CampusFlow · University management platform
        </footer>
      </div>
    </div>
  );
}
