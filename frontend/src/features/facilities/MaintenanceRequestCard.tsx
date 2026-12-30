import { CalendarDays, MapPin, UserRound } from "lucide-react";
import type { MaintenanceRequest } from "../facilities.types";
import { formatFacilityDate } from "../facilities.utils";
import MaintenancePriorityBadge from "./MaintenancePriorityBadge";

const statusStyles: Record<string, string> = {
  submitted: "bg-slate-100 text-slate-700",
  approved: "bg-blue-50 text-blue-700",
  assigned: "bg-violet-50 text-violet-700",
  in_progress: "bg-amber-50 text-amber-700",
  on_hold: "bg-orange-50 text-orange-700",
  completed: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
};

interface MaintenanceRequestCardProps {
  request: MaintenanceRequest;
  onView?: (request: MaintenanceRequest) => void;
}

export default function MaintenanceRequestCard({
  request,
  onView,
}: MaintenanceRequestCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-400">{request.id}</p>
          <h3 className="mt-1 font-bold text-slate-900">{request.title}</h3>
        </div>
        <MaintenancePriorityBadge priority={request.priority} />
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {request.description}
      </p>

      <div className="mt-4 grid gap-2 text-xs text-slate-500 sm:grid-cols-2">
        <span className="flex items-center gap-2">
          <MapPin size={14} /> {request.buildingName}
        </span>
        <span className="flex items-center gap-2">
          <CalendarDays size={14} /> {formatFacilityDate(request.reportedAt)}
        </span>
        <span className="flex items-center gap-2">
          <UserRound size={14} /> {request.reportedBy}
        </span>
        <span>{request.category}</span>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[request.status]}`}
        >
          {request.status.replaceAll("_", " ")}
        </span>
        <button
          type="button"
          onClick={() => onView?.(request)}
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
        >
          View request
        </button>
      </div>
    </article>
  );
}
