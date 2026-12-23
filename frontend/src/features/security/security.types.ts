export type IncidentSeverity = "low" | "medium" | "high" | "critical";

export type IncidentStatus =
  | "reported"
  | "assigned"
  | "investigating"
  | "resolved"
  | "closed";

export type VisitorStatus =
  | "expected"
  | "checked_in"
  | "checked_out"
  | "denied";

export type PatrolStatus =
  | "scheduled"
  | "in_progress"
  | "completed"
  | "missed";

export type OfficerStatus = "available" | "on_duty" | "off_duty";

export interface SecurityIncident {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  reportedBy: string;
  reporterId: string;
  reportedAt: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  assignedOfficer?: string;
  resolution?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  email?: string;
  availability: string;
  emergencyOnly: boolean;
}

export interface SecurityOfficer {
  id: string;
  name: string;
  employeeNumber: string;
  phone: string;
  email: string;
  department: string;
  shift: string;
  status: OfficerStatus;
  assignedZone: string;
  incidentsHandled: number;
}

export interface VisitorRecord {
  id: string;
  fullName: string;
  identificationReference: string;
  phone: string;
  hostName: string;
  purpose: string;
  destination: string;
  expectedAt: string;
  checkedInAt?: string;
  checkedOutAt?: string;
  status: VisitorStatus;
}

export interface PatrolLog {
  id: string;
  officerId: string;
  officerName: string;
  zone: string;
  scheduledAt: string;
  startedAt?: string;
  completedAt?: string;
  status: PatrolStatus;
  observations: string;
}

export interface LostFoundItem {
  id: string;
  title: string;
  description: string;
  category: string;
  locationFound: string;
  reportedBy: string;
  reportedAt: string;
  status: "unclaimed" | "claimed" | "stored";
  contactReference?: string;
}

export interface AccessControlRecord {
  id: string;
  personName: string;
  personReference: string;
  accessPoint: string;
  accessType: "entry" | "exit";
  accessTime: string;
  result: "granted" | "denied";
  reason?: string;
}

export interface EmergencyAlert {
  id: string;
  title: string;
  message: string;
  category: "security" | "fire" | "medical" | "weather" | "general";
  severity: IncidentSeverity;
  issuedAt: string;
  issuedBy: string;
  status: "draft" | "active" | "cancelled" | "expired";
  affectedArea: string;
}
