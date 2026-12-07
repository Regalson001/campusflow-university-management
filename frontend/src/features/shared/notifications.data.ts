
import type { CampusNotification } from "./shared.types";

export const initialNotifications: CampusNotification[] = [
  {
    id: "NTF-001",
    title: "New assignment published",
    message:
      "A new Data Structures assignment is available. Check your course workspace for submission instructions.",
    type: "academic",
    priority: "high",
    createdAt: "2026-12-07T08:30:00+03:00",
    read: false,
    actionUrl: "/student/courses",
    recipientRole: "student",
  },
  {
    id: "NTF-002",
    title: "Fee payment reminder",
    message:
      "Please review your outstanding university fee balance before the payment deadline.",
    type: "finance",
    priority: "high",
    createdAt: "2026-12-06T14:15:00+03:00",
    read: false,
    actionUrl: "/student/finance",
    recipientRole: "student",
  },
  {
    id: "NTF-003",
    title: "Timetable updated",
    message:
      "The Computer Science department has updated the lecture timetable.",
    type: "academic",
    priority: "normal",
    createdAt: "2026-12-06T10:00:00+03:00",
    read: true,
    actionUrl: "/student/timetable",
    recipientRole: "all",
  },
  {
    id: "NTF-004",
    title: "University announcement",
    message:
      "Important academic calendar information is available on the university portal.",
    type: "announcement",
    priority: "normal",
    createdAt: "2026-12-05T09:00:00+03:00",
    read: false,
    recipientRole: "all",
  },
  {
    id: "NTF-005",
    title: "Attendance report ready",
    message:
      "Your latest class attendance report is available for review.",
    type: "academic",
    priority: "low",
    createdAt: "2026-12-04T11:45:00+03:00",
    read: true,
    actionUrl: "/student/attendance",
    recipientRole: "student",
  },
  {
    id: "NTF-006",
    title: "System maintenance notice",
    message:
      "Scheduled platform maintenance will be communicated through official university channels.",
    type: "system",
    priority: "normal",
    createdAt: "2026-12-03T15:30:00+03:00",
    read: true,
    recipientRole: "all",
  },
  {
    id: "NTF-007",
    title: "New student registration",
    message:
      "A new student registration requires administrative review.",
    type: "system",
    priority: "high",
    createdAt: "2026-12-07T12:00:00+03:00",
    read: false,
    actionUrl: "/admin/students",
    recipientRole: "admin",
  },
];
