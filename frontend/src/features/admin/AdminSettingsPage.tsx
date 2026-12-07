
import { useState, type FormEvent } from "react";
import {
  Building2,
  CalendarDays,
  Bell,
  ShieldCheck,
  Save,
  Globe,
  Mail,
  LockKeyhole,
  Settings,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface InstitutionSettings {
  institutionName: string;
  shortName: string;
  supportEmail: string;
  website: string;
  academicYear: string;
  currentSemester: string;
  semesterStart: string;
  semesterEnd: string;
  timezone: string;
}

const defaultSettings: InstitutionSettings = {
  institutionName: "CampusFlow University",
  shortName: "CampusFlow",
  supportEmail: "support@example.com",
  website: "https://example.com",
  academicYear: "2026/2027",
  currentSemester: "Semester 1",
  semesterStart: "2026-09-01",
  semesterEnd: "2026-12-20",
  timezone: "Africa/Nairobi",
};

export default function AdminSettingsPage() {
  const [settings, setSettings] =
    useState<InstitutionSettings>(defaultSettings);

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    assignmentNotifications: true,
    financeNotifications: true,
    systemAlerts: true,
  });

  const [security, setSecurity] = useState({
    requireStrongPasswords: true,
    enableSessionTimeout: true,
    requireAdminVerification: true,
  });

  const [saved, setSaved] = useState(false);

  function updateSetting(
    key: keyof InstitutionSettings,
    value: string,
  ) {
    setSettings((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      settings.semesterStart &&
      settings.semesterEnd &&
      settings.semesterEnd < settings.semesterStart
    ) {
      window.alert("Semester end date must be after its start date.");
      return;
    }

    setSaved(true);
  }

  function handleReset() {
    setSettings(defaultSettings);
    setNotifications({
      emailNotifications: true,
      assignmentNotifications: true,
      financeNotifications: true,
      systemAlerts: true,
    });
    setSecurity({
      requireStrongPasswords: true,
      enableSessionTimeout: true,
      requireAdminVerification: true,
    });
    setSaved(false);
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-semibold text-blue-600">
          SYSTEM CONFIGURATION
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          System Settings
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Configure institutional details, academic preferences, notifications
          and security options.
        </p>
      </section>

      {saved && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          Settings updated in this demo session. Backend persistence has not
          been configured yet.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <Card padding="lg">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Building2 size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Institutional identity
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Set the institution's name and official contact details.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Institution name
              </label>
              <input
                required
                value={settings.institutionName}
                onChange={(event) =>
                  updateSetting("institutionName", event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Short name
              </label>
              <input
                required
                value={settings.shortName}
                onChange={(event) =>
                  updateSetting("shortName", event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Support email
              </label>
              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  required
                  type="email"
                  value={settings.supportEmail}
                  onChange={(event) =>
                    updateSetting("supportEmail", event.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Website
              </label>
              <div className="relative">
                <Globe
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="url"
                  value={settings.website}
                  onChange={(event) =>
                    updateSetting("website", event.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <CalendarDays size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Academic calendar
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Configure the current academic year and semester dates.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Academic year
              </label>
              <input
                required
                value={settings.academicYear}
                onChange={(event) =>
                  updateSetting("academicYear", event.target.value)
                }
                placeholder="2026/2027"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Current semester
              </label>
              <select
                value={settings.currentSemester}
                onChange={(event) =>
                  updateSetting("currentSemester", event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option>Semester 1</option>
                <option>Semester 2</option>
                <option>Semester 3</option>
                <option>Summer Semester</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Semester start
              </label>
              <input
                required
                type="date"
                value={settings.semesterStart}
                onChange={(event) =>
                  updateSetting("semesterStart", event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Semester end
              </label>
              <input
                required
                type="date"
                value={settings.semesterEnd}
                onChange={(event) =>
                  updateSetting("semesterEnd", event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Institution timezone
              </label>
              <select
                value={settings.timezone}
                onChange={(event) =>
                  updateSetting("timezone", event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="Africa/Nairobi">
                  Africa/Nairobi (East Africa Time)
                </option>
                <option value="UTC">UTC</option>
                <option value="Africa/Kampala">Africa/Kampala</option>
                <option value="Africa/Dar_es_Salaam">
                  Africa/Dar es Salaam
                </option>
              </select>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Bell size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Notification preferences
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Choose which categories of alerts should be enabled.
              </p>
            </div>
          </div>

          <div className="mt-6 divide-y divide-slate-100">
            {[
              {
                key: "emailNotifications",
                title: "Email notifications",
                description: "General email notification preference.",
              },
              {
                key: "assignmentNotifications",
                title: "Assignment notifications",
                description: "Updates about assignments and submissions.",
              },
              {
                key: "financeNotifications",
                title: "Finance notifications",
                description: "Alerts about invoices and payment records.",
              },
              {
                key: "systemAlerts",
                title: "System alerts",
                description: "Important platform and administration alerts.",
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex cursor-pointer items-center justify-between gap-4 py-4"
              >
                <span>
                  <span className="block text-sm font-semibold text-slate-800">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {item.description}
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={
                    notifications[item.key as keyof typeof notifications]
                  }
                  onChange={(event) => {
                    setNotifications((current) => ({
                      ...current,
                      [item.key]: event.target.checked,
                    }));
                    setSaved(false);
                  }}
                  className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>
            ))}
          </div>
        </Card>

        <Card padding="lg">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <ShieldCheck size={21} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Security preferences
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Configure intended account-security policies.
              </p>
            </div>
          </div>

          <div className="mt-6 divide-y divide-slate-100">
            {[
              {
                key: "requireStrongPasswords",
                title: "Strong password policy",
                description:
                  "Require strong passwords for platform accounts.",
              },
              {
                key: "enableSessionTimeout",
                title: "Session timeout",
                description:
                  "Enable automatic session expiry after inactivity.",
              },
              {
                key: "requireAdminVerification",
                title: "Admin verification",
                description:
                  "Require additional verification for sensitive admin actions.",
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex cursor-pointer items-center justify-between gap-4 py-4"
              >
                <span>
                  <span className="block text-sm font-semibold text-slate-800">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {item.description}
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={security[item.key as keyof typeof security]}
                  onChange={(event) => {
                    setSecurity((current) => ({
                      ...current,
                      [item.key]: event.target.checked,
                    }));
                    setSaved(false);
                  }}
                  className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>
            ))}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <LockKeyhole size={19} className="mt-0.5 shrink-0" />
            <p>
              These are preference controls only. Actual password enforcement,
              session expiry and additional verification must be implemented
              and enforced by the backend.
            </p>
          </div>
        </Card>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Reset demo settings
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <Save size={17} />
            Save settings
          </button>
        </div>
      </form>

      <Card padding="md">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Settings className="text-slate-500" size={20} />
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Configuration environment
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Frontend demo configuration
              </p>
            </div>
          </div>
          <Badge tone="amber">Local only</Badge>
        </div>
      </Card>
    </div>
  );
}
