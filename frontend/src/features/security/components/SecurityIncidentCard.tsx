import { CalendarClock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import type { SecurityIncident } from "../security.types";
import IncidentSeverityBadge from "./IncidentSeverityBadge";
import IncidentStatusBadge from "./IncidentStatusBadge";

export default function SecurityIncidentCard({
  incident,
  basePath = "/security/incidents",
}: {
  incident: SecurityIncident;
  basePath?: string;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            {incident.id}
          </p>
          <h3 className="mt-1 font-bold text-slate-900">{incident.title}</h3>
        </div>
        <IncidentSeverityBadge severity={incident.severity} />
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-600">{incident.description}</p>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1"><MapPin size={14} /> {incident.location}</span>
        <span className="flex items-center gap-1"><CalendarClock size={14} /> {incident.reportedAt}</span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <IncidentStatusBadge status={incident.status} />
        <Link
          to={`${basePath}/${incident.id}`}
          className="text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          View details →
        </Link>
      </div>
    </article>
  );
}
