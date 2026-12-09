
import { useEffect, useState } from "react";
import type { NotificationPreferences as Preferences } from "@/features/shared/profile/profile.types";
import {
  DEFAULT_NOTIFICATION_PREFERENCES,
  NOTIFICATION_PREFERENCES_KEY,
} from "@/features/shared/profile/profile.constants";
import ProfileSection from "./ProfileSection";

const options: {
  key: keyof Preferences;
  title: string;
  description: string;
}[] = [
  {
    key: "email",
    title: "Email notifications",
    description: "Receive supported updates through email.",
  },
  {
    key: "announcements",
    title: "University announcements",
    description: "Updates about university-wide announcements.",
  },
  {
    key: "academicUpdates",
    title: "Academic updates",
    description: "Course, timetable and academic notifications.",
  },
  {
    key: "financeUpdates",
    title: "Finance updates",
    description: "Fee statements and payment-related notifications.",
  },
  {
    key: "securityAlerts",
    title: "Security alerts",
    description: "Important account and sign-in notifications.",
  },
  {
    key: "systemUpdates",
    title: "System updates",
    description: "Maintenance and platform announcements.",
  },
];

export default function NotificationPreferences() {
  const [preferences, setPreferences] = useState<Preferences>(
    DEFAULT_NOTIFICATION_PREFERENCES,
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(NOTIFICATION_PREFERENCES_KEY);
      if (saved) {
        setPreferences({
          ...DEFAULT_NOTIFICATION_PREFERENCES,
          ...JSON.parse(saved),
        });
      }
    } catch {
      setPreferences(DEFAULT_NOTIFICATION_PREFERENCES);
    }
  }, []);

  function update(key: keyof Preferences, value: boolean) {
    const next = { ...preferences, [key]: value };
    setPreferences(next);
    localStorage.setItem(NOTIFICATION_PREFERENCES_KEY, JSON.stringify(next));
  }

  return (
    <ProfileSection
      id="notifications"
      title="Notification preferences"
      description="Choose the categories of updates you want to receive."
    >
      <div className="divide-y divide-slate-100">
        {options.map((option) => (
          <label
            key={option.key}
            className="flex cursor-pointer items-start justify-between gap-4 py-4"
          >
            <span>
              <span className="block text-sm font-semibold text-slate-800">
                {option.title}
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                {option.description}
              </span>
            </span>
            <input
              type="checkbox"
              checked={preferences[option.key]}
              onChange={(e) => update(option.key, e.target.checked)}
              className="mt-1 h-4 w-4 accent-indigo-600"
            />
          </label>
        ))}
      </div>
    </ProfileSection>
  );
}
