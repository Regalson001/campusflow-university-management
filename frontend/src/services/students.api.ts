
import { api } from "./api";
import type { User } from "@/types/auth";
import type {
  AttendanceRecord,
  Invoice,
  StudentCourse,
  StudentMessage,
  TimetableEntry,
} from "@/features/student/student.data";

export interface StudentDashboardSummary {
  enrolledCourses: number;
  activeCourses: number;
  completedCourses: number;
  attendanceRate: number;
  outstandingBalance: number;
}

export const studentsApi = {
  getProfile() {
    return api.get<User>("/students/me");
  },

  updateProfile(payload: Partial<User>) {
    return api.patch<User>("/students/me", payload);
  },

  getDashboard() {
    return api.get<StudentDashboardSummary>("/students/me/dashboard");
  },

  getCourses() {
    return api.get<StudentCourse[]>("/students/me/courses");
  },

  getTimetable() {
    return api.get<TimetableEntry[]>("/students/me/timetable");
  },

  getAttendance() {
    return api.get<AttendanceRecord[]>("/students/me/attendance");
  },

  getInvoices() {
    return api.get<Invoice[]>("/students/me/invoices");
  },

  getMessages() {
    return api.get<StudentMessage[]>("/students/me/messages");
  },
};
