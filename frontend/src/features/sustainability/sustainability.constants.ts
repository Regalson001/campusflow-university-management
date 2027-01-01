
import type {
  EmissionScope,
  EnvironmentalCondition,
  RecordStatus,
  WasteCategory,
} from "./sustainability.types";

export const RECORD_STATUS_LABELS: Record<RecordStatus, string> = {
  planned: "Planned",
  active: "Active",
  completed: "Completed",
  overdue: "Overdue",
  under_review: "Under review",
  cancelled: "Cancelled",
};

export const WASTE_CATEGORY_LABELS: Record<WasteCategory, string> = {
  general: "General waste",
  organic: "Organic waste",
  plastic: "Plastic",
  paper: "Paper",
  glass: "Glass",
  metal: "Metal",
  electronic: "Electronic waste",
  hazardous: "Hazardous waste",
};

export const ENVIRONMENTAL_CONDITION_LABELS: Record<
  EnvironmentalCondition,
  string
> = {
  good: "Good",
  moderate: "Moderate",
  poor: "Poor",
  critical: "Critical",
};

export const EMISSION_SCOPE_LABELS: Record<EmissionScope, string> = {
  scope_1: "Scope 1 — Direct emissions",
  scope_2: "Scope 2 — Purchased energy",
  scope_3: "Scope 3 — Value chain",
};

export const SUSTAINABILITY_NAVIGATION = [
  { label: "Overview", path: "/admin/sustainability" },
  { label: "Waste management", path: "/admin/sustainability/waste" },
  { label: "Recycling", path: "/admin/sustainability/recycling" },
  {
    label: "Environmental monitoring",
    path: "/admin/sustainability/environment",
  },
  {
    label: "Landscaping",
    path: "/admin/sustainability/landscaping",
  },
  {
    label: "Carbon emissions",
    path: "/admin/sustainability/emissions",
  },
  {
    label: "Water conservation",
    path: "/admin/sustainability/water",
  },
  {
    label: "Energy projects",
    path: "/admin/sustainability/energy",
  },
  {
    label: "Environmental compliance",
    path: "/admin/sustainability/compliance",
  },
  {
    label: "Campaigns",
    path: "/admin/sustainability/campaigns",
  },
  {
    label: "Student participation",
    path: "/admin/sustainability/participation",
  },
  {
    label: "Initiatives",
    path: "/admin/sustainability/initiatives",
  },
  {
    label: "Reports",
    path: "/admin/sustainability/reports",
  },
];
