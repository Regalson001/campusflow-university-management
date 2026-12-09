
import { CheckCircle2, Circle } from "lucide-react";
import type { CampusProfile } from "@/features/shared/profile/profile.types";
import { useProfileCompletion } from "@/features/shared/profile/useProfileCompletion";

const labels: Record<string, string> = {
  firstName: "First name",
  lastName: "Last name",
  email: "Email address",
  phone: "Phone number",
  avatarUrl: "Profile photo",
  department: "Department",
  bio: "Biography",
  location: "Location",
};

export default function ProfileCompletion({
  profile,
}: {
  profile: CampusProfile;
}) {
  const completion = useProfileCompletion(profile);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-slate-900">Profile completion</h2>
          <p className="mt-1 text-xs text-slate-500">
            Complete your information to improve your profile.
          </p>
        </div>
        <span className="text-xl font-bold text-indigo-600">
          {completion.percentage}%
        </span>
      </div>

      <div
        className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuenow={completion.percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Profile completion"
      >
        <div
          className="h-full rounded-full bg-indigo-600 transition-all"
          style={{ width: `${completion.percentage}%` }}
        />
      </div>

      <div className="mt-4 space-y-2">
        {completion.missingFields.map((field) => (
          <div key={field} className="flex items-center gap-2 text-sm text-slate-500">
            <Circle size={15} />
            {labels[field] ?? field}
          </div>
        ))}

        {completion.percentage === 100 && (
          <div className="flex items-center gap-2 text-sm font-medium text-emerald-700">
            <CheckCircle2 size={16} />
            Your profile is complete.
          </div>
        )}
      </div>
    </div>
  );
}
