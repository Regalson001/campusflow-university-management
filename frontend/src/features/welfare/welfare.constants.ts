import type {
  AidStatus,
  AppointmentStatus,
  SupportPriority,
  SupportStatus,
} from "./welfare.types";

export const SUPPORT_STATUS_LABELS: Record<SupportStatus, string> = {
  submitted: "Submitted",
  under_review: "Under review",
  in_progress: "In progress",
  resolved: "Resolved",
  closed: "Closed",
};

export const SUPPORT_PRIORITY_LABELS: Record<SupportPriority, string> = {
  low: "Low",
  normal: "Normal",
  high: "High",
  urgent: "Urgent",
};

export const APPOINTMENT_STATUS_LABELS: Record<AppointmentStatus, string> = {
  requested: "Requested",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const AID_STATUS_LABELS: Record<AidStatus, string> = {
  submitted: "Submitted",
  under_review: "Under review",
  approved: "Approved",
  rejected: "Rejected",
  disbursed: "Disbursed",
};

export const WELFARE_CATEGORIES = [
  "Academic support",
  "Financial hardship",
  "Accommodation",
  "Personal welfare",
  "Accessibility",
  "Other",
];

export const APPOINTMENT_TIMES = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
];
