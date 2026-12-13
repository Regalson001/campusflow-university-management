import type { ReactNode } from "react";

interface Props {
  label: string;
  value: string;
  description?: string;
  icon: ReactNode;
  tone?: "blue" | "green" | "amber" | "purple";
}

const tones = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  purple: "bg-purple-50 text-purple-700",
};

export default function FinanceStatCard({
  label,
  value,
  description,
  icon,
  tone = "blue",
}: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {label}
          </p>

          <p className="mt-3 break-words text-2xl font-bold text-slate-950">
            {value}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${tones[tone]}`}>
          {icon}
        </div>
      </div>

      {description && (
        <p className="mt-4 text-xs leading-5 text-slate-400">
          {description}
        </p>
      )}
    </article>
  );
}
