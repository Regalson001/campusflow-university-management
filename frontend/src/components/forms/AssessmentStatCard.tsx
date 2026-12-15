import type { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  iconStyle?: string;
}

export default function AssessmentStatCard({
  title,
  value,
  description,
  icon: Icon,
  iconStyle = "bg-indigo-50 text-indigo-600",
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-2 text-xs text-slate-500">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${iconStyle}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}
