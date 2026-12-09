
import type {
  NotificationPreferences,
  SecurityPreferences,
} from "./profile.types";

export const PROFILE_STORAGE_KEY = "campusflow_profile_v1";
export const NOTIFICATION_PREFERENCES_KEY =
  "campusflow_notification_preferences_v1";
export const SECURITY_PREFERENCES_KEY =
  "campusflow_security_preferences_v1";
export const PROFILE_ACTIVITY_KEY = "campusflow_profile_activity_v1";

export const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  email: true,
  announcements: true,
  academicUpdates: true,
  financeUpdates: true,
  securityAlerts: true,
  systemUpdates: true,
};

export const DEFAULT_SECURITY_PREFERENCES: SecurityPreferences = {
  twoFactorEnabled: false,
  loginAlerts: true,
  trustedDevice: false,
};

export const PROFILE_COMPLETION_FIELDS = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "avatarUrl",
  "department",
  "bio",
  "location",
] as const;

export const PROFILE_SECTIONS = [
  { id: "personal", label: "Personal information" },
  { id: "contact", label: "Contact information" },
  { id: "security", label: "Security" },
  { id: "notifications", label: "Notifications" },
] as const;

export const MAX_AVATAR_SIZE = 2 * 1024 * 1024;

export const ALLOWED_AVATAR_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];
