
import { CalendarDays, MapPin } from "lucide-react";
import type { CampusProfile } from "@/features/shared/profile/profile.types";
import {
  formatProfileDate,
  getFullName,
  getRoleLabel,
} from "@/features/shared/profile/profile.utils";
import Avatar from "./Avatar";

interface ProfileHeaderProps {
  profile: CampusProfile;
}

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="h-28 bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-500 sm:h-36" />

      <div className="px-5 pb-6 sm:px-7">
        <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
          <Avatar
            firstName={profile.firstName}
            lastName={profile.lastName}
            src={profile.avatarUrl}
            size="xl"
            className="border-4 border-white"
          />
          <span className="mb-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            {getRoleLabel(profile.role)}
          </span>
        </div>

        <div className="mt-4">
          <h1 className="text-2xl font-bold text-slate-900">
            {getFullName(profile)}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{profile.email}</p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
            {profile.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} />
                {profile.location}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} />
              Joined {formatProfileDate(profile.joinedAt)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
