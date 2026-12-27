export type SupportStatus =
  | "submitted"
  | "under_review"
  | "in_progress"
  | "resolved"
  | "closed";

export type SupportPriority = "low" | "normal" | "high" | "urgent";

export type AppointmentStatus =
  | "requested"
  | "confirmed"
  | "completed"
  | "cancelled";

export type AppointmentType =
  | "counselling"
  | "health"
  | "disability_support";

export type AidStatus =
  | "submitted"
  | "under_review"
  | "approved"
  | "rejected"
  | "disbursed";

export interface WelfareSupportRequest {
  id: string;
  reference: string;
  studentName: string;
  studentNumber: string;
  category: string;
  subject: string;
  description: string;
  priority: SupportPriority;
  status: SupportStatus;
  submittedAt: string;
}

export interface WelfareAppointment {
  id: string;
  reference: string;
  studentName: string;
  studentNumber: string;
  service: string;
  appointmentType: AppointmentType;
  appointmentDate: string;
  appointmentTime: string;
  status: AppointmentStatus;
  location: string;
}

export interface WelfareService {
  id: string;
  name: string;
  category: string;
  description: string;
  location: string;
  availability: string;
  iconName: string;
}

export interface AccessibilityRequest {
  id: string;
  studentName: string;
  studentNumber: string;
  supportType: string;
  description: string;
  requestedAt: string;
  status: SupportStatus;
}

export interface FinancialAidRequest {
  id: string;
  studentName: string;
  studentNumber: string;
  aidType: string;
  requestedAmount: number;
  reason: string;
  submittedAt: string;
  status: AidStatus;
}

export interface StudentClub {
  id: string;
  name: string;
  category: string;
  description: string;
  members: number;
  meetingDay: string;
  location: string;
  joined: boolean;
}

export interface WellbeingCampaign {
  id: string;
  title: string;
  category: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  participants: number;
  status: "upcoming" | "ongoing" | "completed";
}

export interface WelfareReportMetric {
  label: string;
  value: number;
  description: string;
}
