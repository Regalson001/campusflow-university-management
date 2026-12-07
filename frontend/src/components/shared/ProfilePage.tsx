
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardCopy,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";
import AvatarUpload from "@/components/shared/AvatarUpload";
import type {
  CampusProfile,
  CampusProfileFormData,
} from "@/features/shared/profile/profile.types";
import {
  getStoredProfile,
  saveStoredProfile,
} from "@/features/shared/profile/profile.storage";

const roleLabels = {
  student: "Student",
  lecturer: "Lecturer",
  admin: "Administrator",
} as const;

function createProfile(
  user: NonNullable<ReturnType<typeof useAuth>["user"]>,
): CampusProfile {
  const stored = getStoredProfile(user.id);

  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    role: user.role,
    department: user.department,
    studentNumber: user.studentNumber,
    staffNumber: user.staffNumber,
    phone: "",
    bio: "",
    avatarUrl: "",
    location: "Nairobi, Kenya",
    emergencyContact: "",
    ...stored,
  };
}

function getInitials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export default function ProfilePage() {
  const { user } = useAuth();

  const initialProfile = useMemo(
    () => (user ? createProfile(user) : null),
    [user],
  );

  const [profile, setProfile] = useState<CampusProfile | null>(
    initialProfile,
  );
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setProfile(initialProfile);
  }, [initialProfile]);

  if (!user || !profile) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <UserRound className="mx-auto h-10 w-10 text-slate-300" />
        <h2 className="mt-3 text-lg font-bold text-slate-900">
          Profile unavailable
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Sign in to view your CampusFlow profile.
        </p>
      </div>
    );
  }

  function updateField<K extends keyof CampusProfileFormData>(
    field: K,
    value: CampusProfileFormData[K],
  ) {
    setProfile((current) =>
      current ? { ...current, [field]: value } : current,
    );
    setSuccess("");
    setError("");
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!profile.firstName.trim() || !profile.lastName.trim()) {
      setError("First name and last name are required.");
      return;
    }

    if (profile.phone && !/^[+\d\s()-]{7,20}$/.test(profile.phone)) {
      setError("Enter a valid phone number.");
      return;
    }

    if (
      profile.emergencyContact &&
      !/^[+\d\s()-]{7,20}$/.test(profile.emergencyContact)
    ) {
      setError("Enter a valid emergency contact number.");
      return;
    }

    setIsSaving(true);

    try {
      const updatedProfile: CampusProfile = {
        ...profile,
        firstName: profile.firstName.trim(),
        lastName: profile.lastName.trim(),
        phone: profile.phone.trim(),
        bio: profile.bio.trim(),
        location: profile.location.trim(),
        emergencyContact: profile.emergencyContact.trim(),
        updatedAt: new Date().toISOString(),
      };

      saveStoredProfile(updatedProfile);
      setProfile(updatedProfile);
      setSuccess("Your profile changes have been saved on this device.");
    } catch {
      setError("Unable to save your profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  const fullName = `${profile.firstName} ${profile.lastName}`;

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to={`/${user.role}/dashboard`}
            className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>

          <p className="text-sm font-semibold text-indigo-600">
            Account management
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-950">
            My profile
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your personal information and campus identity.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
          <ShieldCheck className="h-4 w-4" />
          Account active
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.6fr]">
        <aside className="space-y-6">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="h-28 bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600" />

            <div className="px-6 pb-6">
              <div className="-mt-12 flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-indigo-100 text-2xl font-extrabold text-indigo-700 shadow-lg">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  getInitials(profile.firstName, profile.lastName)
                )}
              </div>

              <h2 className="mt-4 text-xl font-extrabold text-slate-950">
                {fullName}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {roleLabels[profile.role]}
              </p>

              <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-slate-400" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Email address
                    </p>
                    <p className="mt-1 break-all text-sm font-medium text-slate-700">
                      {profile.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Department
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {profile.department || "Not assigned"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {profile.location || "Not provided"}
                    </p>
                  </div>
                </div>

                {(profile.studentNumber || profile.staffNumber) && (
                  <div className="flex items-start gap-3">
                    <BadgeCheck className="mt-0.5 h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        University ID
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {profile.studentNumber || profile.staffNumber}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5">
            <div className="flex items-center gap-2 text-indigo-800">
              <ShieldCheck className="h-5 w-5" />
              <h3 className="font-bold">Profile security</h3>
            </div>
            <p className="mt-2 text-sm leading-6 text-indigo-700">
              Your university email and assigned campus identification are
              managed by the authentication service.
            </p>
            <p className="mt-3 text-xs leading-5 text-indigo-600">
              Contact your university administrator if these details need to
              be changed.
            </p>
          </section>
        </aside>

        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="text-lg font-extrabold text-slate-950">
              Personal information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Update the information associated with your campus account.
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-7 p-6">
            <AvatarUpload
              value={profile.avatarUrl}
              name={fullName}
              onChange={(value) =>
                setProfile((current) =>
                  current ? { ...current, avatarUrl: value } : current,
                )
              }
            />

            <div className="border-t border-slate-100 pt-6">
              <h3 className="mb-4 text-sm font-extrabold text-slate-900">
                Basic details
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    First name
                  </span>
                  <input
                    required
                    value={profile.firstName}
                    onChange={(event) =>
                      updateField("firstName", event.target.value)
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Last name
                  </span>
                  <input
                    required
                    value={profile.lastName}
                    onChange={(event) =>
                      updateField("lastName", event.target.value)
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    University email
                  </span>
                  <input
                    type="email"
                    value={profile.email}
                    readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500"
                  />
                  <span className="mt-1 block text-xs text-slate-400">
                    Email changes require university account verification.
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Phone number
                  </span>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(event) =>
                        updateField("phone", event.target.value)
                      }
                      placeholder="+254 7XX XXX XXX"
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Location
                  </span>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      value={profile.location}
                      onChange={(event) =>
                        updateField("location", event.target.value)
                      }
                      placeholder="City, Country"
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />
                  </div>
                </label>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h3 className="mb-4 text-sm font-extrabold text-slate-900">
                Additional information
              </h3>

              <div className="space-y-5">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    About me
                  </span>
                  <textarea
                    rows={4}
                    maxLength={500}
                    value={profile.bio}
                    onChange={(event) =>
                      updateField("bio", event.target.value)
                    }
                    placeholder="Write a short introduction..."
                    className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                  <span className="mt-1 block text-right text-xs text-slate-400">
                    {profile.bio.length}/500
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Emergency contact number
                  </span>
                  <input
                    type="tel"
                    value={profile.emergencyContact}
                    onChange={(event) =>
                      updateField("emergencyContact", event.target.value)
                    }
                    placeholder="Enter an emergency contact number"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </label>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                {error}
              </div>
            )}

            {success && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                {success}
              </div>
            )}

            <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-6 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setProfile(initialProfile);
                  setError("");
                  setSuccess("");
                }}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
              >
                Reset changes
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                {isSaving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
