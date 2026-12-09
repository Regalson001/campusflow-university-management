
import { useState } from "react";
import type {
  CampusProfile,
  ProfileUpdate,
  ProfileValidationErrors,
} from "./profile.types";
import { validateProfile } from "./profile.validation";

export function useProfileForm(
  initialProfile: CampusProfile,
  onSave: (updates: ProfileUpdate) => boolean,
) {
  const [values, setValues] = useState<CampusProfile>(initialProfile);
  const [errors, setErrors] = useState<ProfileValidationErrors>({});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  function updateField<K extends keyof CampusProfile>(
    field: K,
    value: CampusProfile[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setSuccess(false);
  }

  function resetForm() {
    setValues(initialProfile);
    setErrors({});
    setSuccess(false);
  }

  function submitForm() {
    const validationErrors = validateProfile(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return false;
    }

    setSaving(true);

    try {
      const {
        id,
        role,
        joinedAt,
        ...updates
      } = values;

      const saved = onSave(updates);

      setSuccess(saved);
      return saved;
    } finally {
      setSaving(false);
    }
  }

  return {
    values,
    errors,
    saving,
    success,
    updateField,
    resetForm,
    submitForm,
  };
}
