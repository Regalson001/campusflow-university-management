import type { ApplicationStatus, StudentStatus } from "./student-lifecycle.types";

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  "submitted",
  "under_review",
  "documents_required",
  "accepted",
  "rejected",
  "waitlisted",
];

export const STUDENT_STATUSES: StudentStatus[] = [
  "active",
  "deferred",
  "suspended",
  "graduated",
  "withdrawn",
];

export const INTAKES = [
  "January 2027",
  "May 2027",
  "September 2027",
];

export const DEPARTMENTS = [
  "School of Computing",
  "School of Business",
  "School of Engineering",
  "School of Health Sciences",
];

export const CLEARANCE_DEPARTMENTS = [
  "Finance Office",
  "Library",
  "Academic Registry",
  "Accommodation",
  "Department",
];
