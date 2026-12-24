import { useState } from "react";
import { ArrowLeft, MapPin, UserRound } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import IncidentSeverityBadge from "../components/IncidentSeverityBadge";
import IncidentStatusBadge from "../components/IncidentStatusBadge";
import { demoIncidents } from "../security.data";
import type { IncidentStatus } from "../security.types";

export default function SecurityIncidentDetailsPage() {
  const { incidentId } = useParams();
  const incident = demoIncidents.find((item) => item.id === incidentId);
  const [status, setStatus] = useState<IncidentStatus>(incident?.status ?? "reported");

  if (!incident) {
    return <div className="rounded-2xl border bg-white p-8 text-center">Incident not found.</div>;
  }

  return (
    <div>
      <Link to="/security/incidents" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
        <ArrowLeft size={16} /> Back to incident queue
      </Link>

      <SecuritySectionHeader title={incident.title} description={`Incident reference: ${incident.id}`} />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="rounded-2xl border bg-white p-6">
          <div className="flex flex-wrap gap-2">
            <IncidentSeverityBadge severity={incident.severity} />
            <IncidentStatusBadge status={status} />
          </div>
          <h2 className="mt-6 font-bold text-slate-900">Incident description</h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">{incident.description}</p>

          <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-400">Category</p>
              <p className="mt-1 text-sm font-semibold">{incident.category}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Location</p>
              <p className="mt-1 flex items-center gap-1 text-sm font-semibold"><MapPin size={14} /> {incident.location}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Reported by</p>
              <p className="mt-1 flex items-center gap-1 text-sm font-semibold"><UserRound size={14} /> {incident.reportedBy}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Reported at</p>
              <p className="mt-1 text-sm font-semibold">{incident.reportedAt}</p>
            </div>
          </div>

          {incident.resolution && (
            <div className="mt-6 rounded-xl bg-emerald-50 p-4">
              <p className="font-semibold text-emerald-900">Resolution notes</p>
              <p className="mt-2 text-sm text-emerald-800">{incident.resolution}</p>
            </div>
          )}
        </section>

        <aside className="h-fit rounded-2xl border bg-white p-5">
          <h2 className="font-bold text-slate-900">Demo status management</h2>
          <p className="mt-2 text-xs leading-5 text-slate-500">Change the displayed status locally. This does not update the official incident register.</p>
          <label className="mt-5 block text-sm font-medium">
            Incident status
            <select value={status} onChange={(e) => setStatus(e.target.value as IncidentStatus)} className="mt-2 w-full rounded-xl border px-3 py-3">
              <option value="reported">Reported</option>
              <option value="assigned">Assigned</option>
              <option value="investigating">Investigating</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </label>
          <p className="mt-4 text-xs text-slate-400">Assigned officer: {incident.assignedOfficer ?? "Not assigned"}</p>
        </aside>
      </div>
    </div>
  );
}
