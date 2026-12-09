
import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import type { SecurityPreferences } from "@/features/shared/profile/profile.types";
import {
  DEFAULT_SECURITY_PREFERENCES,
  SECURITY_PREFERENCES_KEY,
} from "@/features/shared/profile/profile.constants";
import ProfileSection from "./ProfileSection";

export default function SecuritySettings() {
  const [settings, setSettings] = useState<SecurityPreferences>(
    DEFAULT_SECURITY_PREFERENCES,
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SECURITY_PREFERENCES_KEY);
      if (saved) {
        setSettings({
          ...DEFAULT_SECURITY_PREFERENCES,
          ...JSON.parse(saved),
        });
      }
    } catch {
      setSettings(DEFAULT_SECURITY_PREFERENCES);
    }
  }, []);

  function update<K extends keyof SecurityPreferences>(
    key: K,
    value: SecurityPreferences[K],
  ) {
    const next = { ...settings, [key]: value };
    setSettings(next);
    localStorage.setItem(SECURITY_PREFERENCES_KEY, JSON.stringify(next));
  }

  const options = [
    {
      key: "twoFactorEnabled" as const,
      title: "Two-factor authentication",
      description: "Add an additional verification step to your account.",
    },
    {
      key: "loginAlerts" as const,
      title: "Login alerts",
      description: "Receive alerts about new account sign-ins.",
    },
    {
      key: "trustedDevice" as const,
      title: "Trust this device",
      description: "Remember this browser as a trusted device.",
    },
  ];

  return (
    <ProfileSection
      title="Account security"
      description="Manage additional account protection preferences."
    >
      <div className="mb-5 flex gap-3 rounded-xl bg-indigo-50 p-4">
        <ShieldCheck className="shrink-0 text-indigo-600" />
        <p className="text-sm text-indigo-900">
          These preferences are saved locally in this prototype. Real security
          enforcement requires backend authentication support.
        </p>
      </div>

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
              checked={settings[option.key]}
              onChange={(e) => update(option.key, e.target.checked)}
              className="mt-1 h-4 w-4 accent-indigo-600"
            />
          </label>
        ))}
      </div>
    </ProfileSection>
  );
}
