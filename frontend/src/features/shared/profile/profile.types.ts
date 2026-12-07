
import type { UserRole } from "@/types/auth";

export interface CampusProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  department?: string;
  studentNumber?: string;
  staffNumber?: string;
  phone: string;
  bio: string;
  avatarUrl: string;
  location: string;
  emergencyContact: string;
  updatedAt?: string;
}

export type CampusProfileFormData = Pick<
  CampusProfile,
  | "firstName"
  | "lastName"
  | "phone"
  | "bio"
  | "location"
  | "emergencyContact"
>;
