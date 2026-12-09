
import type {
  CampusProfile,
  CampusUserRole,
  ProfileActivity,
} from "./profile.types";

export function getFullName(profile: CampusProfile): string {
  return `${profile.firstName} ${profile.lastName}`.trim();
}

export function getInitials(firstName = "", lastName = ""): string {
  const first = firstName.trim().charAt(0);
  const last = lastName.trim().charAt(0);

  return `${first}${last}`.toUpperCase() || "CF";
}

export function getRoleLabel(role: CampusUserRole): string {
  const labels: Record<CampusUserRole, string> = {
    student: "Student",
    lecturer: "Lecturer",
    admin: "Administrator",
  };

  return labels[role];
}

export function formatProfileDate(value: string): string {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatActivityDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Unknown date";

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function createActivity(
  title: string,
  description: string,
  type: ProfileActivity["type"] = "profile",
): ProfileActivity {
  return {
    id: crypto.randomUUID(),
    title,
    description,
    timestamp: new Date().toISOString(),
    type,
  };
}

export function getRoleSpecificIdentifier(profile: CampusProfile): string {
  if (profile.role === "student") {
    return profile.registrationNumber || "Not provided";
  }

  if (profile.role === "lecturer") {
    return profile.staffNumber || "Not provided";
  }

  return "Administrator account";
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
