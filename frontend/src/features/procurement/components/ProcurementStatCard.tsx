import type { ReactNode } from "react";

interface Props {
  title: string;
  value: string | number;
  description: string;
  icon: ReactNode;
  iconClassName?: string;
}

export default function ProcurementStatCard({
  title,
  value,
  description,
  icon,
  iconClassName = "bg-indigo-50 text-indigo-600",
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-xl p-2.5 ${iconClassName}`}>{icon}</div>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}
