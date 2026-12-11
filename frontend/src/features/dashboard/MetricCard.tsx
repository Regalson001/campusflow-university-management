import {
  BookOpen,
  CalendarCheck,
  ChartNoAxesCombined,
  ClipboardCheck,
  GraduationCap,
  Wallet,
  Users,
  UserCog,
  type LucideIcon,
} from "lucide-react";
import type { DashboardMetric } from "@/features/dashboard/dashboard.types";
import TrendIndicator from "./TrendIndicator";

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  CalendarCheck,
  ChartNoAxesCombined,
  ClipboardCheck,
  GraduationCap,
  Wallet,
  Users,
  UserCog,
};

const toneMap = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-emerald-50 text-emerald-700",
  orange: "bg-orange-50 text-orange-700",
  purple: "bg-purple-50 text-purple-700",
  red: "bg-red-50 text-red-700",
};

interface Props {
  metric: DashboardMetric;
}

export default function MetricCard({ metric }: Props) {
  const Icon = iconMap[metric.icon] ?? ChartNoAxesCombined;
  const tone = metric.tone ?? "blue";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {metric.label}
          </p>

          <p className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
            {metric.value}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${toneMap[tone]}`}>
          <Icon size={21} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <TrendIndicator value={metric.change} />
        <span className="text-xs text-slate-500">
          {metric.description}
        </span>
      </div>
    </article>
  );
}
