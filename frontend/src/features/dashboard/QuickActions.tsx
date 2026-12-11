import {
  BookOpen,
  CalendarCheck,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardCheck,
  GraduationCap,
  Wallet,
  Users,
  UserCog,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { QuickAction } from "@/features/dashboard/dashboard.types";

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  CalendarCheck,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardCheck,
  GraduationCap,
  Wallet,
  Users,
  UserCog,
};

interface Props {
  actions: QuickAction[];
}

export default function QuickActions({ actions }: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {actions.map((action) => {
        const Icon = iconMap[action.icon] ?? BookOpen;

        return (
          <Link
            key={action.id}
            to={action.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm"
          >
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
              <Icon size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">
                {action.label}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {action.description}
              </p>
            </div>

            <ArrowUpRight
              size={17}
              className="text-slate-400 transition group-hover:text-blue-600"
            />
          </Link>
        );
      })}
    </div>
  );
}
