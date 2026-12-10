import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  CreditCard,
  FileText,
  MessageSquare,
  Bell,
  Settings,
  UserRound,
  Users,
  Building2,
  ChartNoAxesCombined,
  Wallet,
  Library,
  Clock,
  BriefcaseBusiness,
  ShieldCheck,
  ClipboardCheck,
  BookMarked,
} from "lucide-react";

import type {
  NavigationConfig,
  NavigationRole,
} from "./navigation.types";

export const STUDENT_NAVIGATION: NavigationConfig = {
  role: "student",
  title: "Student workspace",
  groups: [
    {
      id: "overview",
      label: "OVERVIEW",
      items: [
        {
          id: "dashboard",
          label: "Dashboard",
          href: "/student",
          icon: LayoutDashboard,
          exact: true,
        },
        {
          id: "announcements",
          label: "Announcements",
          href: "/student/announcements",
          icon: Bell,
          badge: {
            label: "New",
            variant: "primary",
          },
        },
      ],
    },
    {
      id: "academics",
      label: "ACADEMICS",
      items: [
        {
          id: "courses",
          label: "My Courses",
          href: "/student/courses",
          icon: BookOpen,
        },
        {
          id: "timetable",
          label: "Timetable",
          href: "/student/timetable",
          icon: CalendarDays,
        },
        {
          id: "assignments",
          label: "Assignments",
          href: "/student/assignments",
          icon: ClipboardList,
        },
        {
          id: "examinations",
          label: "Examinations",
          href: "/student/examinations",
          icon: ClipboardCheck,
        },
        {
          id: "results",
          label: "Academic Results",
          href: "/student/results",
          icon: GraduationCap,
        },
        {
          id: "library",
          label: "Digital Library",
          href: "/student/library",
          icon: Library,
        },
      ],
    },
    {
      id: "services",
      label: "STUDENT SERVICES",
      items: [
        {
          id: "fees",
          label: "Fees & Payments",
          href: "/student/finance",
          icon: Wallet,
        },
        {
          id: "documents",
          label: "My Documents",
          href: "/student/documents",
          icon: FileText,
        },
        {
          id: "messages",
          label: "Messages",
          href: "/student/messages",
          icon: MessageSquare,
        },
      ],
    },
    {
      id: "account",
      label: "ACCOUNT",
      items: [
        {
          id: "profile",
          label: "My Profile",
          href: "/student/profile",
          icon: UserRound,
        },
        {
          id: "settings",
          label: "Account Settings",
          href: "/student/settings/account",
          icon: Settings,
        },
      ],
    },
  ],
};

export const LECTURER_NAVIGATION: NavigationConfig = {
  role: "lecturer",
  title: "Lecturer workspace",
  groups: [
    {
      id: "overview",
      label: "OVERVIEW",
      items: [
        {
          id: "dashboard",
          label: "Dashboard",
          href: "/lecturer",
          icon: LayoutDashboard,
          exact: true,
        },
        {
          id: "announcements",
          label: "Announcements",
          href: "/lecturer/announcements",
          icon: Bell,
        },
      ],
    },
    {
      id: "teaching",
      label: "TEACHING",
      items: [
        {
          id: "courses",
          label: "My Courses",
          href: "/lecturer/courses",
          icon: BookOpen,
        },
        {
          id: "students",
          label: "My Students",
          href: "/lecturer/students",
          icon: Users,
        },
        {
          id: "timetable",
          label: "Teaching Timetable",
          href: "/lecturer/timetable",
          icon: CalendarDays,
        },
        {
          id: "attendance",
          label: "Attendance",
          href: "/lecturer/attendance",
          icon: ClipboardCheck,
        },
        {
          id: "assignments",
          label: "Assignments",
          href: "/lecturer/assignments",
          icon: ClipboardList,
        },
        {
          id: "grading",
          label: "Grading & Results",
          href: "/lecturer/grading",
          icon: GraduationCap,
        },
      ],
    },
    {
      id: "workspace",
      label: "WORKSPACE",
      items: [
        {
          id: "resources",
          label: "Teaching Resources",
          href: "/lecturer/resources",
          icon: BookMarked,
        },
        {
          id: "messages",
          label: "Messages",
          href: "/lecturer/messages",
          icon: MessageSquare,
        },
        {
          id: "reports",
          label: "Reports",
          href: "/lecturer/reports",
          icon: ChartNoAxesCombined,
        },
      ],
    },
    {
      id: "account",
      label: "ACCOUNT",
      items: [
        {
          id: "profile",
          label: "My Profile",
          href: "/lecturer/profile",
          icon: UserRound,
        },
        {
          id: "settings",
          label: "Account Settings",
          href: "/lecturer/settings/account",
          icon: Settings,
        },
      ],
    },
  ],
};

export const ADMIN_NAVIGATION: NavigationConfig = {
  role: "admin",
  title: "Administration workspace",
  groups: [
    {
      id: "overview",
      label: "OVERVIEW",
      items: [
        {
          id: "dashboard",
          label: "Dashboard",
          href: "/admin",
          icon: LayoutDashboard,
          exact: true,
        },
        {
          id: "analytics",
          label: "Analytics",
          href: "/admin/analytics",
          icon: ChartNoAxesCombined,
        },
      ],
    },
    {
      id: "management",
      label: "UNIVERSITY MANAGEMENT",
      items: [
        {
          id: "students",
          label: "Students",
          href: "/admin/students",
          icon: GraduationCap,
        },
        {
          id: "lecturers",
          label: "Lecturers",
          href: "/admin/lecturers",
          icon: Users,
        },
        {
          id: "departments",
          label: "Departments",
          href: "/admin/departments",
          icon: Building2,
        },
        {
          id: "programmes",
          label: "Academic Programmes",
          href: "/admin/programmes",
          icon: BookOpen,
        },
        {
          id: "courses",
          label: "Courses",
          href: "/admin/courses",
          icon: Library,
        },
      ],
    },
    {
      id: "operations",
      label: "OPERATIONS",
      items: [
        {
          id: "finance",
          label: "Finance",
          href: "/admin/finance",
          icon: CreditCard,
        },
        {
          id: "timetable",
          label: "Timetables",
          href: "/admin/timetables",
          icon: CalendarDays,
        },
        {
          id: "attendance",
          label: "Attendance",
          href: "/admin/attendance",
          icon: Clock,
        },
        {
          id: "reports",
          label: "Reports",
          href: "/admin/reports",
          icon: FileText,
        },
      ],
    },
    {
      id: "security",
      label: "SYSTEM",
      items: [
        {
          id: "users",
          label: "User Management",
          href: "/admin/users",
          icon: ShieldCheck,
        },
        {
          id: "messages",
          label: "Messages",
          href: "/admin/messages",
          icon: MessageSquare,
        },
        {
          id: "settings",
          label: "System Settings",
          href: "/admin/settings",
          icon: Settings,
        },
        {
          id: "profile",
          label: "My Profile",
          href: "/admin/profile",
          icon: UserRound,
        },
      ],
    },
  ],
};

export const NAVIGATION_CONFIGS: Record<
  NavigationRole,
  NavigationConfig
> = {
  student: STUDENT_NAVIGATION,
  lecturer: LECTURER_NAVIGATION,
  admin: ADMIN_NAVIGATION,
};

export function getNavigationConfig(
  role: NavigationRole,
): NavigationConfig {
  return NAVIGATION_CONFIGS[role];
}
