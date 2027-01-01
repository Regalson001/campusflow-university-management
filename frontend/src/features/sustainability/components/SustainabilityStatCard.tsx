
import type { ReactNode } from "react";

interface Props {
  label: string;
  value: string | number;
  description: string;
  icon: ReactNode;
  accent?: string;
}

export default function SustainabilityStatCard({
  label,
  value,
  description,
  icon,
  accent = "bg-emerald-50 text-emerald-600",
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {value}
          </p>
          <p className="mt-2 text-xs text-slate-500">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${accent}`}>{icon}</div>
      </div>
    </div>
  );
}
