
export type RecordStatus =
  | "planned"
  | "active"
  | "completed"
  | "overdue"
  | "under_review"
  | "cancelled";

export type WasteCategory =
  | "general"
  | "organic"
  | "plastic"
  | "paper"
  | "glass"
  | "metal"
  | "electronic"
  | "hazardous";

export type EnvironmentalCondition =
  | "good"
  | "moderate"
  | "poor"
  | "critical";

export type EmissionScope = "scope_1" | "scope_2" | "scope_3";

export interface WasteRecord {
  id: string;
  category: WasteCategory;
  location: string;
  quantityKg: number;
  collectionDate: string;
  collector: string;
  disposalMethod: string;
  status: RecordStatus;
}

export interface RecyclingRecord {
  id: string;
  material: string;
  location: string;
  quantityKg: number;
  recyclingPartner: string;
  collectionDate: string;
  status: RecordStatus;
}

export interface EnvironmentalReading {
  id: string;
  parameter: string;
  location: string;
  value: number;
  unit: string;
  condition: EnvironmentalCondition;
  recordedAt: string;
}

export interface LandscapingRecord {
  id: string;
  project: string;
  location: string;
  treesPlanted: number;
  areaSqm: number;
  coordinator: string;
  status: RecordStatus;
  date: string;
}

export interface EmissionRecord {
  id: string;
  source: string;
  building: string;
  scope: EmissionScope;
  activityAmount: number;
  activityUnit: string;
  emissionFactor: number;
  factorUnit: string;
  period: string;
}

export interface ConservationProject {
  id: string;
  title: string;
  category: "water" | "energy" | "waste" | "biodiversity";
  location: string;
  description: string;
  target: number;
  achieved: number;
  unit: string;
  budgetKES: number;
  status: RecordStatus;
}

export interface EnvironmentalInspection {
  id: string;
  title: string;
  location: string;
  inspector: string;
  inspectionDate: string;
  result: "passed" | "failed" | "pending";
  findings: string;
  correctiveAction: string;
}

export interface SustainabilityCampaign {
  id: string;
  title: string;
  description: string;
  category: string;
  startDate: string;
  endDate: string;
  participants: number;
  status: RecordStatus;
}

export interface SustainabilityParticipant {
  id: string;
  name: string;
  department: string;
  activity: string;
  points: number;
  joinedAt: string;
}

export interface SustainabilityGoal {
  id: string;
  title: string;
  baseline: number;
  target: number;
  current: number;
  unit: string;
  deadline: string;
}
