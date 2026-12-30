import { CalendarDays, Repeat2, Wrench } from "lucide-react";
import type { MaintenanceSchedule } from "../facilities.types";
import { formatFacilityDate } from "../facilities.utils";

export default function MaintenanceScheduleCard({
  schedule,
}: {
  schedule: MaintenanceSchedule;
}) {
  const statusClass = {
    scheduled: "bg-blue-50 text-blue-700",
    in_progress: "bg-amber-50 text-amber-700",
    completed: "bg-emerald-50 text-emerald-700",
    overdue: "bg-rose-50 text-rose-700",
  }[schedule.status];

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-400">{schedule.id}</p>
          <h3 className="mt-1 font-bold text-slate-900">{schedule.title}</h3>
          <p className="mt-1 text-sm text-slate-500">{schedule.buildingName}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}>
          {schedule.status.replaceAll("_", " ")}
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-500">
        {schedule.description}
      </p>

      <div className="mt-4 grid gap-3 text-xs text-slate-500 sm:grid-cols-2">
        <span className="flex items-center gap-2">
          <CalendarDays size={15} />
          {formatFacilityDate(schedule.scheduledDate)}
        </span>
        <span className="flex items-center gap-2">
          <Repeat2 size={15} />
          {schedule.frequency}
        </span>
        <span className="flex items-center gap-2 sm:col-span-2">
          <Wrench size={15} />
          {schedule.assignedTeam}
        </span>
      </div>
    </article>
  );
}
