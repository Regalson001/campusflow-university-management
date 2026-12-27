import { CalendarDays, ClipboardList } from "lucide-react";
import type { WelfareSupportRequest } from "../welfare.types";
import { formatWelfareDate } from "../welfare.utils";
import WelfareStatusBadge from "./WelfareStatusBadge";

interface SupportRequestCardProps {
  request: WelfareSupportRequest;
}

export default function SupportRequestCard({
  request,
}: SupportRequestCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-wide text-indigo-600">
            {request.reference}
          </p>
          <h3 className="mt-2 font-bold text-slate-900">{request.subject}</h3>
          <p className="mt-1 text-sm text-slate-500">{request.category}</p>
        </div>
        <WelfareStatusBadge status={request.status} />
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-600">
        {request.description}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span className="flex items-center gap-2 text-xs text-slate-500">
          <CalendarDays size={15} />
          {formatWelfareDate(request.submittedAt)}
        </span>
        <span className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <ClipboardList size={15} />
          {request.priority} priority
        </span>
      </div>
    </article>
  );
}
