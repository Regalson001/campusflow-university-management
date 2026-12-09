
import { useCallback, useEffect, useState } from "react";
import type { CampusProfile, ProfileUpdate } from "./profile.types";
import {
  PROFILE_ACTIVITY_KEY,
  PROFILE_STORAGE_KEY,
} from "./profile.constants";
import { DEMO_PROFILE, DEMO_PROFILE_ACTIVITY } from "./profile.data";
import { createActivity } from "./profile.utils";

function readProfile(): CampusProfile {
  try {
    const saved = localStorage.getItem(PROFILE_STORAGE_KEY);

    if (saved) {
      return { ...DEMO_PROFILE, ...JSON.parse(saved) };
    }
  } catch (error) {
    console.error("Unable to read saved profile:", error);
  }

  return DEMO_PROFILE;
}

export function useProfile() {
  const [profile, setProfile] = useState<CampusProfile>(DEMO_PROFILE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setProfile(readProfile());

      if (!localStorage.getItem(PROFILE_ACTIVITY_KEY)) {
        localStorage.setItem(
          PROFILE_ACTIVITY_KEY,
          JSON.stringify(DEMO_PROFILE_ACTIVITY),
        );
      }
    } catch {
      setError("Your browser could not load profile information.");
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = useCallback((updates: ProfileUpdate) => {
    try {
      const nextProfile: CampusProfile = {
        ...readProfile(),
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify(nextProfile),
      );

      setProfile(nextProfile);

      const savedActivities = localStorage.getItem(PROFILE_ACTIVITY_KEY);
      const activities = savedActivities
        ? JSON.parse(savedActivities)
        : DEMO_PROFILE_ACTIVITY;

      const nextActivities = [
        createActivity(
          "Profile updated",
          "Your profile information was updated.",
        ),
        ...activities,
      ].slice(0, 20);

      localStorage.setItem(
        PROFILE_ACTIVITY_KEY,
        JSON.stringify(nextActivities),
      );

      setError(null);
      return true;
    } catch {
      setError("Your changes could not be saved in this browser.");
      return false;
    }
  }, []);

  const resetProfile = useCallback(() => {
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
      setProfile(DEMO_PROFILE);
      setError(null);
      return true;
    } catch {
      setError("Unable to reset your profile.");
      return false;
    }
  }, []);

  return {
    profile,
    loading,
    error,
    updateProfile,
    resetProfile,
  };
}
