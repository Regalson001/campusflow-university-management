
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { validatePasswordChange } from "@/features/shared/profile/profile.validation";
import ProfileSection from "./ProfileSection";

export default function PasswordChangeForm() {
  const [values, setValues] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");

  function update(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setMessage("");
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();

    const validation = validatePasswordChange(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) return;

    setMessage(
      "Your password passed the interface checks. Connect this form to the authentication API before enabling password changes.",
    );

    setValues({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  }

  return (
    <ProfileSection
      id="security"
      title="Change password"
      description="Use a strong password that you do not use elsewhere."
    >
      <form onSubmit={submit} className="space-y-4">
        {(
          [
            ["currentPassword", "Current password"],
            ["newPassword", "New password"],
            ["confirmPassword", "Confirm new password"],
          ] as const
        ).map(([field, label]) => (
          <div key={field}>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              {label}
            </label>
            <div className="relative">
              <LockKeyhole className="absolute left-3 top-3 text-slate-400" size={17} />
              <input
                type={visible ? "text" : "password"}
                autoComplete="new-password"
                value={values[field]}
                onChange={(e) => update(field, e.target.value)}
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-11 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              <button
                type="button"
                onClick={() => setVisible((current) => !current)}
                className="absolute right-3 top-3 text-slate-400"
                aria-label={visible ? "Hide passwords" : "Show passwords"}
              >
                {visible ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {errors[field] && (
              <p className="mt-1 text-xs text-red-600">{errors[field]}</p>
            )}
          </div>
        ))}

        <p className="text-xs text-slate-500">
          Password changes are not active until the backend authentication
          endpoint is connected.
        </p>

        <button
          type="submit"
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Validate password
        </button>

        {message && (
          <p role="status" className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
            {message}
          </p>
        )}
      </form>
    </ProfileSection>
  );
}
