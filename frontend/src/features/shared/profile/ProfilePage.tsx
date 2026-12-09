
import { useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { useProfile } from "@/features/shared/profile/useProfile";
import {
  ContactInformationForm,
  PersonalInformationForm,
  ProfileCompletion,
  ProfileErrorState,
  ProfileHeader,
  ProfileNavigation,
  ProfileSkeleton,
  ProfileSummaryCard,
} from "@/components/shared/profile";
import type { ProfileUpdate } from "@/features/shared/profile/profile.types";

export default function ProfilePage() {
  const {
    profile,
    loading,
    error,
    updateProfile,
    resetProfile,
  } = useProfile();

  const [updates, setUpdates] = useState<ProfileUpdate>({});
  const [message, setMessage] = useState("");

  if (loading) return <ProfileSkeleton />;

  if (error && !profile) {
    return <ProfileErrorState message={error} />;
  }

  function updateField(changes: ProfileUpdate) {
    setUpdates((current) => ({ ...current, ...changes }));
    setMessage("");
  }

  function saveChanges() {
    const nextProfile = { ...profile, ...updates };
    const saved = updateProfile(updates);

    if (saved) {
      setUpdates({});
      setMessage("Your profile has been updated successfully.");
    } else {
      setMessage("Unable to save your changes. Please try again.");
    }

    return nextProfile;
  }

  function handleReset() {
    const confirmed = window.confirm(
      "Reset your local profile to the demonstration profile?",
    );

    if (!confirmed) return;

    if (resetProfile()) {
      setUpdates({});
      setMessage("Demo profile restored.");
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-indigo-600">My account</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            My profile
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your personal information and university profile.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Reset demo profile
        </button>
      </div>

      <ProfileHeader profile={{ ...profile, ...updates }} />

      {message && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"
        >
          <CheckCircle2 size={18} className="shrink-0" />
          {message}
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <ProfileNavigation />

          <PersonalInformationForm
            profile={{ ...profile, ...updates }}
            onChange={updateField}
          />

          <ContactInformationForm
            profile={{ ...profile, ...updates }}
            onChange={updateField}
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={saveChanges}
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              Save profile changes
            </button>
          </div>
        </div>

        <aside className="space-y-6">
          <ProfileCompletion profile={{ ...profile, ...updates }} />
          <ProfileSummaryCard profile={{ ...profile, ...updates }} />
        </aside>
      </div>
    </div>
  );
}
