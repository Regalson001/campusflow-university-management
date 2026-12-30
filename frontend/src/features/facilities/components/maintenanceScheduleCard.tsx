export type EquipmentStatus =
  | "operational"
  | "under_repair"
  | "retired"
  | "out_of_service";

export type ContractorStatus =
  | "active"
  | "pending"
  | "suspended"
  | "inactive";

export type MaintenanceTeamCategory =
  | "electrical"
  | "plumbing"
  | "cleaning"
  | "general"
  | "hvac"
  | "grounds";

export interface MaintenanceSchedule {
  id: string;
  title: string;
  buildingName: string;
  category: MaintenanceTeamCategory;
  assignedTeam: string;
  scheduledDate: string;
  frequency: "once" | "weekly" | "monthly" | "quarterly" | "annually";
  status: "scheduled" | "in_progress" | "completed" | "overdue";
  description: string;
}

export interface MaintenanceTechnician {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialty: MaintenanceTeamCategory;
  team: string;
  status: "available" | "busy" | "off_duty";
  activeJobs: number;
}

export interface MaintenanceTeam {
  id: string;
  name: string;
  category: MaintenanceTeamCategory;
  supervisor: string;
  technicianCount: number;
  activeJobs: number;
  status: "active" | "inactive";
  description: string;
}

export interface FacilityEquipment {
  id: string;
  name: string;
  assetCode: string;
  category: string;
  buildingName: string;
  location: string;
  purchaseDate: string;
  purchaseCost: number;
  status: EquipmentStatus;
  assignedDepartment: string;
  lastServiced: string;
  nextService: string;
}

export interface MaintenanceInventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  minimumQuantity: number;
  unit: string;
  unitCost: number;
  storageLocation: string;
}

export interface FacilityContractor {
  id: string;
  companyName: string;
  serviceCategory: string;
  contactPerson: string;
  email: string;
  phone: string;
  contractStart: string;
  contractEnd: string;
  status: ContractorStatus;
}

export interface MaintenanceExpense {
  id: string;
  description: string;
  category: string;
  buildingName: string;
  supplier: string;
  amount: number;
  date: string;
  status: "pending" | "approved" | "rejected" | "paid";
}

export interface FacilityFaultReport {
  id: string;
  title: string;
  buildingName: string;
  location: string;
  category: string;
  description: string;
  reporter: string;
  priority: MaintenancePriority;
  reportedAt: string;
  status: MaintenanceStatus;
}
