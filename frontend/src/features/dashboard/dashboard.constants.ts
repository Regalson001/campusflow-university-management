import type {
  ActivityItem,
  DashboardEvent,
  DashboardMetric,
  QuickAction,
} from "./dashboard.types";

export const studentMetrics: DashboardMetric[] = [
  {
    id: "courses",
    label: "Enrolled Courses",
    value: "6",
    change: 8,
    description: "Across this semester",
    icon: "BookOpen",
    tone: "blue",
  },
  {
    id: "attendance",
    label: "Attendance Rate",
    value: "94.5%",
    change: 3.2,
    description: "Current semester",
    icon: "CalendarCheck",
    tone: "green",
  },
  {
    id: "gpa",
    label: "Current GPA",
    value: "3.72",
    change: 5.4,
    description: "Cumulative performance",
    icon: "GraduationCap",
    tone: "purple",
  },
  {
    id: "fees",
    label: "Outstanding Fees",
    value: "KES 12,500",
    change: -12,
    description: "Remaining balance",
    icon: "Wallet",
    tone: "orange",
  },
];

export const lecturerMetrics: DashboardMetric[] = [
  {
    id: "courses",
    label: "Active Courses",
    value: "8",
    change: 12,
    description: "Currently assigned",
    icon: "BookOpen",
    tone: "blue",
  },
  {
    id: "students",
    label: "Total Students",
    value: "324",
    change: 8.5,
    description: "Across your courses",
    icon: "Users",
    tone: "green",
  },
  {
    id: "assignments",
    label: "Pending Reviews",
    value: "27",
    change: -6,
    description: "Awaiting assessment",
    icon: "ClipboardCheck",
    tone: "orange",
  },
  {
    id: "attendance",
    label: "Average Attendance",
    value: "91.8%",
    change: 2.4,
    description: "Across your classes",
    icon: "CalendarCheck",
    tone: "purple",
  },
];

export const adminMetrics: DashboardMetric[] = [
  {
    id: "students",
    label: "Total Students",
    value: "8,420",
    change: 12.8,
    description: "Registered learners",
    icon: "Users",
    tone: "blue",
  },
  {
    id: "lecturers",
    label: "Teaching Staff",
    value: "486",
    change: 4.2,
    description: "Active lecturers",
    icon: "GraduationCap",
    tone: "purple",
  },
  {
    id: "revenue",
    label: "Fee Collection",
    value: "KES 18.4M",
    change: 9.6,
    description: "Current academic year",
    icon: "Wallet",
    tone: "green",
  },
  {
    id: "attendance",
    label: "Average Attendance",
    value: "89.4%",
    change: 2.1,
    description: "Institution-wide",
    icon: "CalendarCheck",
    tone: "orange",
  },
];

export const demoActivities: ActivityItem[] = [
  {
    id: "1",
    title: "Assignment submitted",
    description: "You submitted the Database Systems assignment.",
    timestamp: "10 minutes ago",
    category: "academic",
    status: "success",
  },
  {
    id: "2",
    title: "Fee payment received",
    description: "A payment of KES 5,000 was recorded.",
    timestamp: "1 hour ago",
    category: "finance",
    status: "success",
  },
  {
    id: "3",
    title: "New course announcement",
    description: "A lecturer published a new course update.",
    timestamp: "3 hours ago",
    category: "course",
    status: "pending",
  },
  {
    id: "4",
    title: "Timetable updated",
    description: "Your weekly timetable was updated.",
    timestamp: "Yesterday",
    category: "system",
    status: "warning",
  },
];

export const demoEvents: DashboardEvent[] = [
  {
    id: "1",
    title: "Database Systems Lecture",
    date: "2026-12-14",
    time: "09:00 AM",
    location: "Lecture Hall A",
    category: "Lecture",
  },
  {
    id: "2",
    title: "Software Engineering CAT",
    date: "2026-12-15",
    time: "11:00 AM",
    location: "Computer Lab 2",
    category: "Assessment",
  },
  {
    id: "3",
    title: "Academic Advising",
    date: "2026-12-16",
    time: "02:00 PM",
    location: "Administration Block",
    category: "Meeting",
  },
];

export const studentQuickActions: QuickAction[] = [
  {
    id: "courses",
    label: "My Courses",
    description: "View enrolled courses",
    href: "/student/courses",
    icon: "BookOpen",
  },
  {
    id: "timetable",
    label: "Timetable",
    description: "Check your class schedule",
    href: "/student/timetable",
    icon: "CalendarDays",
  },
  {
    id: "fees",
    label: "Fee Statement",
    description: "Review your fee balance",
    href: "/student/finance",
    icon: "Wallet",
  },
  {
    id: "results",
    label: "Academic Results",
    description: "View your performance",
    href: "/student/results",
    icon: "GraduationCap",
  },
];

export const lecturerQuickActions: QuickAction[] = [
  {
    id: "courses",
    label: "My Courses",
    description: "Manage assigned courses",
    href: "/lecturer/courses",
    icon: "BookOpen",
  },
  {
    id: "attendance",
    label: "Attendance",
    description: "Record class attendance",
    href: "/lecturer/attendance",
    icon: "CalendarCheck",
  },
  {
    id: "assignments",
    label: "Assignments",
    description: "Review submissions",
    href: "/lecturer/assignments",
    icon: "ClipboardCheck",
  },
  {
    id: "students",
    label: "Students",
    description: "View your class lists",
    href: "/lecturer/students",
    icon: "Users",
  },
];

export const adminQuickActions: QuickAction[] = [
  {
    id: "students",
    label: "Manage Students",
    description: "Student records and profiles",
    href: "/admin/students",
    icon: "Users",
  },
  {
    id: "staff",
    label: "Manage Staff",
    description: "Lecturer and staff records",
    href: "/admin/staff",
    icon: "UserCog",
  },
  {
    id: "finance",
    label: "Finance Reports",
    description: "Institution financial overview",
    href: "/admin/finance",
    icon: "Wallet",
  },
  {
    id: "reports",
    label: "System Reports",
    description: "View institutional analytics",
    href: "/admin/reports",
    icon: "ChartNoAxesCombined",
  },
];
