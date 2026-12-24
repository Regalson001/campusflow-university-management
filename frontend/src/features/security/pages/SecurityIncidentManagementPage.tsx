import { useState } from "react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import IncidentSeverityBadge from "../components/IncidentSeverityBadge";
import IncidentStatusBadge from "../components/IncidentStatusBadge";
import { demoIncidents } from "../security.data";
import type { IncidentStatus, SecurityIncident } from "../security.types";

export default function SecurityIncidentManagementPage() {
  const [incidents, setIncidents] = useState<SecurityIncident[]>(demoIncidents);

  function updateStatus(id: string, status: IncidentStatus) {
    setIncidents((current) =>
      current.map((incident) =>
        incident.id === id ? { ...incident, status } : incident,
      ),
    );
  }

  return (
    <div>
      <SecuritySectionHeader title="Incident Management" description="Review incident reports and manage their demonstration workflow status." />

      <div className="space-y-4">
        {incidents.map((incident) => (
          <article key={incident.id} className="rounded-2xl border bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-blue-700">{incident.id}</p>
                <h2 className="mt-1 font-bold text-slate-900">{incident.title}</h2>
                <p className="mt-2 text-sm text-slate-500">{incident.description}</p>
              </div>
              <IncidentSeverityBadge severity={incident.severity} />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
              <div className="flex items-center gap-2">
                <IncidentStatusBadge status={incident.status} />
                <span className="text-xs text-slate-400">{incident.location}</span>
              </div>
              <select
                value={incident.status}
                onChange={(event) => updateStatus(incident.id, event.target.value as IncidentStatus)}
                className="rounded-lg border px-3 py-2 text-xs"
                aria-label={`Change status for ${incident.id}`}
              >
                <option value="reported">Reported</option>
                <option value="assigned">Assigned</option>
                <option value="investigating">Investigating</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-500">Status changes exist only in this page's local state.</p>
    </div>
  );
}
