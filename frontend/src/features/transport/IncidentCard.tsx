import { AlertTriangle, CalendarClock } from "lucide-react";
import type { TransportIncident } from "../transport.types";

const severityStyles = {
  low: "bg-slate-100 text-slate-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700",
};

export default function IncidentCard({ incident }: { incident: TransportIncident }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-red-50 p-2 text-red-600">
          <AlertTriangle size={19} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-slate-900">{incident.title}</h3>
            <span className={`rounded-full px-2 py-1 text-xs font-semibold capitalize ${severityStyles[incident.severity]}`}>
              {incident.severity}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600">{incident.description}</p>
          <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
            <CalendarClock size={14} /> {incident.reportedAt} · {incident.reportedBy}
          </p>
        </div>
      </div>
    </article>
  );
}
