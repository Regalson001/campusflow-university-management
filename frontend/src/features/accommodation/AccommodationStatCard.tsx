import type { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  color?: string;
}

export default function AccommodationStatCard({
  title,
  value,
  description,
  icon: Icon,
  color = "text-blue-600 bg-blue-50",
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
          <p className="mt-2 text-xs text-slate-500">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}
