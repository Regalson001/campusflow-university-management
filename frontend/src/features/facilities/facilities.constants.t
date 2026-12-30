import type {
  FacilityCategory,
  FacilityStatus,
  MaintenancePriority,
  MaintenanceStatus,
} from "./facilities.types";

export const FACILITY_STATUS_LABELS: Record<FacilityStatus, string> = {
  operational: "Operational",
  maintenance: "Under maintenance",
  unavailable: "Unavailable",
  under_inspection: "Under inspection",
};

export const MAINTENANCE_STATUS_LABELS: Record<
  MaintenanceStatus,
  string
> = {
  submitted: "Submitted",
  approved: "Approved",
  assigned: "Assigned",
  in_progress: "In progress",
  on_hold: "On hold",
  completed: "Completed",
  rejected: "Rejected",
};

export const PRIORITY_LABELS: Record<MaintenancePriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
};

export const FACILITY_CATEGORY_LABELS: Record<FacilityCategory, string> = {
  classroom: "Classroom",
  laboratory: "Laboratory",
  library: "Library",
  office: "Office",
  residence: "Student residence",
  sports: "Sports facility",
  administration: "Administration",
  other: "Other",
};

export const MAINTENANCE_CATEGORIES = [
  "Electrical",
  "Plumbing",
  "Furniture",
  "Air conditioning",
  "Cleaning",
  "Structural",
  "Internet and connectivity",
  "Security equipment",
  "Other",
];

export const PRIORITY_OPTIONS = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
  { label: "Critical", value: "critical" },
];

export const MAINTENANCE_STATUS_OPTIONS = [
  { label: "Submitted", value: "submitted" },
  { label: "Approved", value: "approved" },
  { label: "Assigned", value: "assigned" },
  { label: "In progress", value: "in_progress" },
  { label: "On hold", value: "on_hold" },
  { label: "Completed", value: "completed" },
  { label: "Rejected", value: "rejected" },
];
