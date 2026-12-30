export type FacilityStatus =
  | "operational"
  | "maintenance"
  | "unavailable"
  | "under_inspection";

export type MaintenancePriority = "low" | "medium" | "high" | "critical";

export type MaintenanceStatus =
  | "submitted"
  | "approved"
  | "assigned"
  | "in_progress"
  | "on_hold"
  | "completed"
  | "rejected";

export type FacilityCategory =
  | "classroom"
  | "laboratory"
  | "library"
  | "office"
  | "residence"
  | "sports"
  | "administration"
  | "other";

export interface CampusBuilding {
  id: string;
  name: string;
  code: string;
  location: string;
  category: FacilityCategory;
  floors: number;
  capacity: number;
  status: FacilityStatus;
  manager: string;
  description: string;
  lastInspection: string;
}

export interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  buildingId: string;
  buildingName: string;
  location: string;
  category: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  reportedBy: string;
  reportedAt: string;
  assignedTo?: string;
  dueDate?: string;
}

export interface WorkOrder {
  id: string;
  requestId: string;
  title: string;
  buildingName: string;
  technician: string;
  department: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  createdAt: string;
  dueDate: string;
  estimatedCost: number;
}

export interface FacilityInspection {
  id: string;
  buildingId: string;
  buildingName: string;
  inspectionType: string;
  inspector: string;
  scheduledDate: string;
  status: "scheduled" | "in_progress" | "passed" | "failed";
  notes: string;
}

export interface FacilityMetric {
  label: string;
  value: string | number;
  description: string;
  icon: string;
}
