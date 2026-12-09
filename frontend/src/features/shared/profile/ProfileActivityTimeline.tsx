
import { useEffect, useState } from "react";
import { Clock3, LockKeyhole, Settings2, UserRound } from "lucide-react";
import type { ProfileActivity } from "@/features/shared/profile/profile.types";
import { PROFILE_ACTIVITY_KEY } from "@/features/shared/profile/profile.constants";
import { DEMO_PROFILE_ACTIVITY } from "@/features/shared/profile/profile.data";
import { formatActivityDate } from "@/features/shared/profile/profile.utils";
import ProfileSection from "./ProfileSection";

const icons = {
  profile: UserRound,
  security: LockKeyhole,
  account: Settings2,
  system: Clock3,
};

export default function ProfileActivityTimeline() {
  const [activities, setActivities] = useState<ProfileActivity[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PROFILE_ACTIVITY_KEY);
      setActivities(saved ? JSON.parse(saved) : DEMO_PROFILE_ACTIVITY);
    } catch {
      setActivities(DEMO_PROFILE_ACTIVITY);
    }
  }, []);

  return (
    <ProfileSection
      title="Recent account activity"
      description="A record of recent profile-related activity in this browser."
    >
      {activities.length === 0 ? (
        <p className="text-sm text-slate-500">No recent activity available.</p>
      ) : (
        <div className="space-y-5">
          {activities.map((activity) => {
            const Icon = icons[activity.type];

            return (
              <div key={activity.id} className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                  <Icon size={17} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {activity.description}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {formatActivityDate(activity.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </ProfileSection>
  );
}
