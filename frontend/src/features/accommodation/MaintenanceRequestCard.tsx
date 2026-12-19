import { CalendarDays, MapPin, Wrench } from "lucide-react";
import type { MaintenanceRequest } from "../accommodation.types";
import { formatAccommodationDate } from "../accommodation.utils";
import MaintenancePriorityBadge from "./MaintenancePriorityBadge";

export default function MaintenanceRequestCard({
  request,
}: {
  request: MaintenanceRequest;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <Wrench size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">{request.title}</h3>
            <p className="mt-1 text-xs text-slate-500">{request.id} · {request.category}</p>
          </div>
        </div>
        <MaintenancePriorityBadge priority={request.priority} />
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-600">{request.description}</p>

      <div className="mt-4 grid gap-2 text-xs text-slate-500 sm:grid-cols-2">
        <span className="flex items-center gap-2"><MapPin size={14} /> {request.hostelName}, Room {request.roomNumber}</span>
        <span className="flex items-center gap-2"><CalendarDays size={14} /> {formatAccommodationDate(request.submittedAt)}</span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
        <span className="text-slate-500">Assigned: {request.assignedTo}</span>
        <span className="font-semibold capitalize text-blue-700">{request.status.replace("_", " ")}</span>
      </div>
    </article>
  );
}
