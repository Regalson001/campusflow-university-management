
import { useState } from "react";
import { Menu } from "lucide-react";
import { PROFILE_SECTIONS } from "@/features/shared/profile/profile.constants";

export default function ProfileNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="rounded-2xl border border-slate-200 bg-white p-3">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 lg:hidden"
        aria-expanded={open}
      >
        Profile sections
        <Menu size={18} />
      </button>

      <div className={`${open ? "block" : "hidden"} mt-2 space-y-1 lg:block`}>
        {PROFILE_SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700"
          >
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
