import { WEEKDAYS } from "../attendance.constants";
import type { TimetableClass } from "../attendance.types";
import TimetableClassCard from "./TimetableClassCard";
import { CalendarDays } from "lucide-react";

interface Props {
  classes: TimetableClass[];
  days?: string[];
  compact?: boolean;
}

export default function TimetableCalendar({
  classes,
  days = WEEKDAYS.slice(0, 5),
  compact = false,
}: Props) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <div className="grid min-w-[900px] grid-cols-5 divide-x divide-slate-200">
        {days.map((day) => {
          const dayClasses = classes
            .filter((item) => item.day === day)
            .sort((a, b) => a.startTime.localeCompare(b.startTime));

          return (
            <section key={day} className="min-h-[390px]">
              <div className="border-b border-slate-200 bg-slate-50 px-3 py-4 text-center">
                <p className="text-sm font-bold text-slate-800">{day}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {dayClasses.length} classes
                </p>
              </div>

              <div className="space-y-3 p-3">
                {dayClasses.length ? (
                  dayClasses.map((item) => (
                    <TimetableClassCard
                      key={item.id}
                      item={item}
                      compact={compact}
                    />
                  ))
                ) : (
                  <div className="flex min-h-40 flex-col items-center justify-center text-center text-slate-400">
                    <CalendarDays size={22} />
                    <p className="mt-2 text-xs">No classes scheduled</p>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
