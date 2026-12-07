
import type { CampusProfile } from "./profile.types";

function storageKey(userId: string) {
  return `campusflow:profile:${userId}`;
}

export function getStoredProfile(
  userId: string,
): Partial<CampusProfile> | null {
  try {
    const value = localStorage.getItem(storageKey(userId));
    return value ? (JSON.parse(value) as Partial<CampusProfile>) : null;
  } catch {
    return null;
  }
}

export function saveStoredProfile(profile: CampusProfile): void {
  localStorage.setItem(
    storageKey(profile.id),
    JSON.stringify(profile),
  );
}
