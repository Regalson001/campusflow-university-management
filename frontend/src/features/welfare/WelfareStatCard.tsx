import type { LucideIcon } from "lucide-react";

interface WelfareStatCardProps {
  label: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  tone?: "indigo" | "emerald" | "amber" | "blue" | "rose";
}

const tones = {
  indigo: "bg-indigo-50 text-indigo-600",
  emerald: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
  blue: "bg-blue-50 text-blue-600",
  rose: "bg-rose-50 text-rose-600",
};

export default function WelfareStatCard({
  label,
  value,
  description,
  icon: Icon,
  tone = "indigo",
}: WelfareStatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-2xl font-bold text-slate-900">{value}</p>
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${tones[tone]}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}
