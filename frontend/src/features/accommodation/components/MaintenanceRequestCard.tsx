import { CalendarDays, MapPin, Wrench } from "lucide-react";
import type { MaintenanceRequest } from "../accommodation.types";
import MaintenancePriorityBadge from "./MaintenancePriorityBadge";

export default function MaintenanceRequestCard({
  request,
}: {
  request: MaintenanceRequest;
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{request.title}</h3>
          <p className="mt-1 text-sm text-slate-500">{request.description}</p>
        </div>
        <MaintenancePriorityBadge priority={request.priority} />
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <MapPin size={14} /> {request.hostelName}, {request.roomNumber}
        </span>
        <span className="flex items-center gap-1">
          <CalendarDays size={14} /> {request.submittedAt}
        </span>
        <span className="flex items-center gap-1">
          <Wrench size={14} /> {request.status.replace("_", " ")}
        </span>
      </div>
    </article>
  );
}
