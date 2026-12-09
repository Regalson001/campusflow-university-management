
import type { CampusProfile, ProfileUpdate } from "@/features/shared/profile/profile.types";
import ProfileField from "./ProfileField";
import ProfileSection from "./ProfileSection";

interface ContactInformationFormProps {
  profile: CampusProfile;
  onChange: (updates: ProfileUpdate) => void;
  errors?: Record<string, string>;
}

export default function ContactInformationForm({
  profile,
  onChange,
  errors = {},
}: ContactInformationFormProps) {
  return (
    <ProfileSection
      id="contact"
      title="Contact information"
      description="Keep your contact details up to date."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <ProfileField
          label="Email address"
          name="email"
          type="email"
          required
          value={profile.email}
          error={errors.email}
          onChange={(e) => onChange({ email: e.target.value })}
        />

        <ProfileField
          label="Phone number"
          name="phone"
          type="tel"
          value={profile.phone}
          error={errors.phone}
          hint="Include your country code, for example +254."
          onChange={(e) => onChange({ phone: e.target.value })}
        />

        <ProfileField
          label="Website"
          name="website"
          type="url"
          value={profile.website}
          error={errors.website}
          placeholder="https://example.com"
          onChange={(e) => onChange({ website: e.target.value })}
        />
      </div>
    </ProfileSection>
  );
}
