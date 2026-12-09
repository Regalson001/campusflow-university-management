
import type { ReactNode } from "react";

interface ProfileFormProps {
  children: ReactNode;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  saving?: boolean;
  submitLabel?: string;
}

export default function ProfileForm({
  children,
  onSubmit,
  saving = false,
  submitLabel = "Save changes",
}: ProfileFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {children}

      <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
