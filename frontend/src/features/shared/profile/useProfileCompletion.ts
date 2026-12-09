
import { useMemo } from "react";
import type { CampusProfile } from "./profile.types";
import { PROFILE_COMPLETION_FIELDS } from "./profile.constants";

export function useProfileCompletion(profile: CampusProfile) {
  return useMemo(() => {
    const missingFields = PROFILE_COMPLETION_FIELDS.filter((field) => {
      return !String(profile[field] ?? "").trim();
    });

    const totalFields = PROFILE_COMPLETION_FIELDS.length;
    const completedFields = totalFields - missingFields.length;

    return {
      percentage: Math.round((completedFields / totalFields) * 100),
      completedFields,
      totalFields,
      missingFields: [...missingFields],
    };
  }, [profile]);
}
