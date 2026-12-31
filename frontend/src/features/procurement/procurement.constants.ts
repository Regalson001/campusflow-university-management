export const PROCUREMENT_CATEGORIES = [
  "ICT Equipment",
  "Office Supplies",
  "Laboratory Equipment",
  "Furniture",
  "Cleaning Supplies",
  "Construction Materials",
  "Library Resources",
  "Electrical Equipment",
  "Transport Supplies",
  "Other",
];

export const PROCUREMENT_DEPARTMENTS = [
  "ICT Department",
  "Finance Department",
  "Academic Affairs",
  "Library",
  "Engineering",
  "Student Affairs",
  "Facilities and Estates",
  "Human Resources",
  "Administration",
];

export const PROCUREMENT_STATUS_LABELS: Record<string, string> = {
  draft: "Draft",
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  ordered: "Ordered",
  partially_received: "Partially received",
  received: "Received",
  cancelled: "Cancelled",
};

export const PROCUREMENT_STATUS_STYLES: Record<string, string> = {
  draft: "bg-slate-100 text-slate-700",
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-emerald-100 text-emerald-700",
  rejected: "bg-rose-100 text-rose-700",
  ordered: "bg-blue-100 text-blue-700",
  partially_received: "bg-violet-100 text-violet-700",
  received: "bg-green-100 text-green-700",
  cancelled: "bg-slate-200 text-slate-600",
};
