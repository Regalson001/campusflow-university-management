
import type {
  CampusProfile,
  ProfileValidationErrors,
} from "./profile.types";
import { isValidEmail } from "./profile.utils";

export function validateProfile(
  profile: CampusProfile,
): ProfileValidationErrors {
  const errors: ProfileValidationErrors = {};

  if (!profile.firstName.trim()) {
    errors.firstName = "First name is required.";
  }

  if (!profile.lastName.trim()) {
    errors.lastName = "Last name is required.";
  }

  if (!profile.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!isValidEmail(profile.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (
    profile.phone.trim() &&
    !/^[+()\d\s-]{7,20}$/.test(profile.phone.trim())
  ) {
    errors.phone = "Enter a valid phone number.";
  }

  if (profile.website.trim()) {
    try {
      const url = new URL(profile.website);
      if (!["http:", "https:"].includes(url.protocol)) {
        errors.website = "Website must use HTTP or HTTPS.";
      }
    } catch {
      errors.website = "Enter a valid website URL.";
    }
  }

  return errors;
}

export function validatePasswordChange(values: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): ProfileValidationErrors {
  const errors: ProfileValidationErrors = {};

  if (!values.currentPassword) {
    errors.currentPassword = "Enter your current password.";
  }

  if (values.newPassword.length < 8) {
    errors.newPassword = "Password must contain at least 8 characters.";
  }

  if (!/[A-Z]/.test(values.newPassword)) {
    errors.newPassword = "Include at least one uppercase letter.";
  }

  if (!/[a-z]/.test(values.newPassword)) {
    errors.newPassword = "Include at least one lowercase letter.";
  }

  if (!/\d/.test(values.newPassword)) {
    errors.newPassword = "Include at least one number.";
  }

  if (values.newPassword !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (
    values.currentPassword &&
    values.currentPassword === values.newPassword
  ) {
    errors.newPassword = "Choose a password different from the current one.";
  }

  return errors;
}
