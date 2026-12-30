import { ArrowUpRight } from "lucide-react";

interface FacilityStatCardProps {
  label: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
  iconClassName?: string;
}

export default function FacilityStatCard({
  label,
  value,
  description,
  icon: Icon,
  iconClassName = "bg-indigo-50 text-indigo-600",
}: FacilityStatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>
        <div className={`rounded-xl p-3 ${iconClassName}`}>
          <Icon size={21} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
        <ArrowUpRight size={14} />
        <span>{description}</span>
      </div>
    </div>
  );
}
