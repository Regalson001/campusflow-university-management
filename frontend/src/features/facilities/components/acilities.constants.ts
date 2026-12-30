export const EQUIPMENT_STATUS_LABELS = {
  operational: "Operational",
  under_repair: "Under repair",
  retired: "Retired",
  out_of_service: "Out of service",
} as const;

export const CONTRACTOR_STATUS_LABELS = {
  active: "Active",
  pending: "Pending approval",
  suspended: "Suspended",
  inactive: "Inactive",
} as const;

export const TEAM_CATEGORY_LABELS = {
  electrical: "Electrical",
  plumbing: "Plumbing",
  cleaning: "Cleaning",
  general: "General maintenance",
  hvac: "HVAC",
  grounds: "Grounds and landscaping",
} as const;

export const MAINTENANCE_FREQUENCIES = [
  "once",
  "weekly",
  "monthly",
  "quarterly",
  "annually",
] as const;

export const INVENTORY_LOW_STOCK_THRESHOLD = 5;
