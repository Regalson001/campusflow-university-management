export type StaffStatus =
  | "active"
  | "on_leave"
  | "suspended"
  | "inactive";

export type EmploymentType =
  | "permanent"
  | "contract"
  | "part_time"
  | "temporary";

export type LeaveStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled";

export type PayrollStatus =
  | "draft"
  | "processing"
  | "paid"
  | "failed";

export interface StaffMember {
  id: string;
  staffNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  employmentType: EmploymentType;
  status: StaffStatus;
  joiningDate: string;
  salary: number;
  manager: string;
  location: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  head: string;
  staffCount: number;
  location: string;
  budget: number;
}

export interface LeaveRequest {
  id: string;
  staffId: string;
  staffName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  submittedAt: string;
}

export interface StaffContract {
  id: string;
  staffId: string;
  staffName: string;
  contractType: EmploymentType;
  startDate: string;
  endDate?: string;
  status: "active" | "expired" | "pending";
  documentName: string;
}

export interface RecruitmentApplication {
  id: string;
  applicantName: string;
  email: string;
  position: string;
  department: string;
  appliedAt: string;
  status: "received" | "shortlisted" | "interview" | "offered" | "rejected";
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
  netSalary: number;
  status: PayrollStatus;
}

export interface SalaryStructure {
  id: string;
  grade: string;
  title: string;
  minimumSalary: number;
  maximumSalary: number;
  housingAllowance: number;
  transportAllowance: number;
}

export interface PerformanceReview {
  id: string;
  staffId: string;
  staffName: string;
  reviewer: string;
  period: string;
  score: number;
  rating: string;
  comments: string;
  status: "pending" | "completed";
}

export interface StaffBenefit {
  id: string;
  staffId: string;
  staffName: string;
  benefitType: string;
  description: string;
  amount: number;
  status: "pending" | "approved" | "rejected" | "paid";
}

export interface TrainingProgramme {
  id: string;
  title: string;
  provider: string;
  startDate: string;
  endDate: string;
  participants: number;
  capacity: number;
  status: "upcoming" | "ongoing" | "completed";
}

export interface HRAnnouncement {
  id: string;
  title: string;
  content: string;
  category: string;
  publishedAt: string;
  author: string;
  priority: "normal" | "important" | "urgent";
}

export interface AttendanceRecord {
  id: string;
  staffId: string;
  staffName: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: "present" | "late" | "absent" | "remote";
}

export interface DisciplinaryRecord {
  id: string;
  staffId: string;
  staffName: string;
  caseType: string;
  description: string;
  dateOpened: string;
  status: "open" | "under_review" | "closed";
}

export interface HRFilter {
  search: string;
  department: string;
  status: string;
}
