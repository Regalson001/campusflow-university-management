
import { Mail, Phone, UserRound } from "lucide-react";
import type { CampusProfile } from "@/features/shared/profile/profile.types";
import { getRoleSpecificIdentifier } from "@/features/shared/profile/profile.utils";

interface ProfileSummaryCardProps {
  profile: CampusProfile;
}

export default function ProfileSummaryCard({
  profile,
}: ProfileSummaryCardProps) {
  const identifierLabel =
    profile.role === "student"
      ? "Registration number"
      : profile.role === "lecturer"
        ? "Staff number"
        : "Account type";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-bold text-slate-900">Profile summary</h2>

      <div className="mt-5 space-y-4">
        <div className="flex gap-3">
          <UserRound className="mt-0.5 text-slate-400" size={18} />
          <div>
            <p className="text-xs text-slate-500">{identifierLabel}</p>
            <p className="text-sm font-medium text-slate-800">
              {getRoleSpecificIdentifier(profile)}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Mail className="mt-0.5 text-slate-400" size={18} />
          <div className="min-w-0">
            <p className="text-xs text-slate-500">Email address</p>
            <p className="break-all text-sm font-medium text-slate-800">
              {profile.email}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Phone className="mt-0.5 text-slate-400" size={18} />
          <div>
            <p className="text-xs text-slate-500">Phone number</p>
            <p className="text-sm font-medium text-slate-800">
              {profile.phone || "Not provided"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
