import { CalendarDays } from "lucide-react";
import { getGreeting } from "@/features/dashboard/dashboard.utils";
import type { DateRange } from "@/features/dashboard/dashboard.types";
import DateRangeFilter from "./DateRangeFilter";

interface Props {
  name: string;
  subtitle: string;
  range: DateRange;
  onRangeChange: (range: DateRange) => void;
}

export default function DashboardHeader({
  name,
  subtitle,
  range,
  onRangeChange,
}: Props) {
  const today = new Intl.DateTimeFormat("en-KE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
      <div>
        <p className="text-sm font-semibold text-blue-700">
          {getGreeting()}
        </p>

        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Welcome back, {name}
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          {subtitle}
        </p>

        <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
          <CalendarDays size={14} />
          {today}
        </p>
      </div>

      <DateRangeFilter
        value={range}
        onChange={onRangeChange}
      />
    </header>
  );
}
