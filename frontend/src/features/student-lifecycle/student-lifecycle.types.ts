export type ApplicationStatus =
  | "submitted"
  | "under_review"
  | "documents_required"
  | "accepted"
  | "rejected"
  | "waitlisted";

export type StudentStatus =
  | "active"
  | "deferred"
  | "suspended"
  | "graduated"
  | "withdrawn";

export type ClearanceStatus = "pending" | "cleared" | "blocked";

export interface Programme {
  id: string;
  code: string;
  name: string;
  department: string;
  qualification: string;
  durationYears: number;
  capacity: number;
  enrolled: number;
}

export interface AdmissionApplication {
  id: string;
  reference: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nationalId: string;
  programmeId: string;
  intake: string;
  submittedAt: string;
  status: ApplicationStatus;
  points: number;
  documentsComplete: boolean;
  reviewerNotes?: string;
}

export interface StudentRecord {
  id: string;
  admissionNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  programmeId: string;
  yearOfStudy: number;
  intake: string;
  status: StudentStatus;
  joinedAt: string;
  department: string;
}

export interface ClearanceItem {
  id: string;
  label: string;
  department: string;
  status: ClearanceStatus;
  notes?: string;
}

export interface GraduationCandidate {
  id: string;
  studentId: string;
  admissionNumber: string;
  studentName: string;
  programme: string;
  department: string;
  cohort: string;
  clearance: ClearanceStatus;
  creditsCompleted: number;
  creditsRequired: number;
}

export interface AlumniRecord {
  id: string;
  name: string;
  admissionNumber: string;
  programme: string;
  graduationYear: number;
  email: string;
  currentRole: string;
  organisation: string;
}

export interface LifecycleStat {
  label: string;
  value: string | number;
  description: string;
}
