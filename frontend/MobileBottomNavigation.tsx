import {
  Home,
  BookOpen,
  CalendarDays,
  Bell,
  UserRound,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import type { NavigationRole } from "@/features/shared/navigation";

interface MobileBottomNavigationProps {
  role: NavigationRole;
}

const items = [
  {
    label: "Home",
    path: "",
    icon: Home,
  },
  {
    label: "Courses",
    path: "/courses",
    icon: BookOpen,
  },
  {
    label: "Timetable",
    path: "/timetable",
    icon: CalendarDays,
  },
  {
    label: "Updates",
    path: "/announcements",
    icon: Bell,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: UserRound,
  },
];

export default function MobileBottomNavigation({
  role,
}: MobileBottomNavigationProps) {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-30 flex h-[72px] items-center justify-around border-t border-slate-200 bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-5px_20px_rgba(15,23,42,0.05)] backdrop-blur-xl lg:hidden"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const href = `/${role}${item.path}`;

        return (
          <NavLink
            key={item.label}
            to={href}
            end={item.path === ""}
            className={({ isActive }) =>
              `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition ${
                isActive
                  ? "text-indigo-600"
                  : "text-slate-400 hover:text-slate-700"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}
