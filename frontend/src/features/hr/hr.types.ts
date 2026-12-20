export type EmploymentStatus = "active" | "on_leave" | "probation" | "inactive";
export type StaffType = "academic" | "administrative" | "technical" | "support";
export type LeaveStatus = "pending" | "approved" | "rejected";
export type AttendanceStatus = "present" | "late" | "absent" | "on_leave";
export type RecruitmentStatus = "open" | "closed" | "on_hold";

export interface StaffMember {
  id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: string;
  departmentName: string;
  jobTitle: string;
  staffType: StaffType;
  employmentStatus: EmploymentStatus;
  employmentDate: string;
  employmentType: "permanent" | "contract" | "part_time";
  location: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  head: string;
  description: string;
  staffCount: number;
  budget: number;
  location: string;
}

export interface LeaveRequest {
  id: string;
  staffId: string;
  staffName: string;
  department: string;
  leaveType: "annual" | "sick" | "compassionate" | "maternity" | "paternity" | "unpaid";
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  submittedAt: string;
}

export interface StaffAttendance {
  id: string;
  staffId: string;
  staffName: string;
  department: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  status: AttendanceStatus;
}

export interface JobVacancy {
  id: string;
  title: string;
  department: string;
  employmentType: string;
  location: string;
  closingDate: string;
  applications: number;
  status: RecruitmentStatus;
}

export interface PayrollRecord {
  id: string;
  staffId: string;
  staffName: string;
  department: string;
  period: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netPay: number;
  status: "draft" | "approved" | "paid";
}

export interface PerformanceReview {
  id: string;
  staffId: string;
  staffName: string;
  department: string;
  reviewPeriod: string;
  reviewer: string;
  score: number;
  rating: "outstanding" | "exceeds" | "meets" | "needs_improvement";
  status: "pending" | "completed";
  comments: string;
}

export interface Payslip {
  id: string;
  employeeNumber: string;
  staffName: string;
  period: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netPay: number;
  paymentDate: string;
  status: "paid" | "processing";
}
