import { CalendarDays, Clock3 } from "lucide-react";
import type { LeaveRequest } from "../hr.types";
import { LEAVE_TYPE_LABELS } from "../hr.constants";
import { formatHRDate } from "../hr.utils";
import HRStatusBadge from "./HRStatusBadge";

interface LeaveRequestCardProps {
  request: LeaveRequest;
}

export default function LeaveRequestCard({
  request,
}: LeaveRequestCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{request.staffName}</h3>
          <p className="mt-1 text-sm text-slate-500">
            {request.department}
          </p>
        </div>
        <HRStatusBadge status={request.status} />
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
        <span className="flex items-center gap-2">
          <CalendarDays size={16} className="text-indigo-500" />
          {formatHRDate(request.startDate)} – {formatHRDate(request.endDate)}
        </span>
        <span className="flex items-center gap-2">
          <Clock3 size={16} className="text-indigo-500" />
          {request.days} days
        </span>
      </div>

      <p className="mt-3 text-sm font-medium text-slate-700">
        {LEAVE_TYPE_LABELS[request.type]}
      </p>
      <p className="mt-1 text-sm text-slate-500">{request.reason}</p>
    </article>
  );
}
