
import type { CampusProfile, ProfileUpdate } from "@/features/shared/profile/profile.types";
import ProfileField from "./ProfileField";
import ProfileSection from "./ProfileSection";
import AvatarUpload from "./AvatarUpload";

interface PersonalInformationFormProps {
  profile: CampusProfile;
  onChange: (updates: ProfileUpdate) => void;
  errors?: Record<string, string>;
}

export default function PersonalInformationForm({
  profile,
  onChange,
  errors = {},
}: PersonalInformationFormProps) {
  return (
    <ProfileSection
      id="personal"
      title="Personal information"
      description="Manage your name, profile photo and personal details."
    >
      <div className="mb-7">
        <AvatarUpload
          firstName={profile.firstName}
          lastName={profile.lastName}
          value={profile.avatarUrl}
          onChange={(avatarUrl) => onChange({ avatarUrl })}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <ProfileField
          label="First name"
          name="firstName"
          required
          value={profile.firstName}
          error={errors.firstName}
          onChange={(e) => onChange({ firstName: e.target.value })}
        />

        <ProfileField
          label="Last name"
          name="lastName"
          required
          value={profile.lastName}
          error={errors.lastName}
          onChange={(e) => onChange({ lastName: e.target.value })}
        />

        <ProfileField
          label="Department"
          name="department"
          value={profile.department}
          onChange={(e) => onChange({ department: e.target.value })}
        />

        <ProfileField
          label="Location"
          name="location"
          value={profile.location}
          onChange={(e) => onChange({ location: e.target.value })}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="profile-bio" className="mb-1.5 block text-sm font-medium text-slate-700">
          About me
        </label>
        <textarea
          id="profile-bio"
          rows={4}
          maxLength={500}
          value={profile.bio}
          onChange={(e) => onChange({ bio: e.target.value })}
          placeholder="Write a short introduction..."
          className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
        <p className="mt-1 text-right text-xs text-slate-400">
          {profile.bio.length}/500
        </p>
      </div>
    </ProfileSection>
  );
}
