import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import SecurityIncidentCard from "../components/SecurityIncidentCard";
import { demoIncidents } from "../security.data";
import { sortIncidentsBySeverity } from "../security.utils";

export default function SecurityIncidentQueuePage() {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("all");
  const [status, setStatus] = useState("all");

  const incidents = useMemo(() => {
    const filtered = demoIncidents.filter((incident) => {
      const matchesSearch = `${incident.title} ${incident.id} ${incident.location}`
        .toLowerCase().includes(search.toLowerCase());
      const matchesSeverity = severity === "all" || incident.severity === severity;
      const matchesStatus = status === "all" || incident.status === status;
      return matchesSearch && matchesSeverity && matchesStatus;
    });

    return sortIncidentsBySeverity(filtered);
  }, [search, severity, status]);

  return (
    <div>
      <SecuritySectionHeader
        title="Security Incident Queue"
        description="Review, prioritize and monitor reported campus incidents."
      />

      <div className="mb-6 grid gap-3 md:grid-cols-3">
        <div className="flex items-center gap-2 rounded-xl border bg-white px-3">
          <Search size={17} className="text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full py-3 text-sm outline-none" placeholder="Search incidents..." />
        </div>
        <select value={severity} onChange={(e) => setSeverity(e.target.value)} className="rounded-xl border bg-white px-3 py-3 text-sm">
          <option value="all">All severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border bg-white px-3 py-3 text-sm">
          <option value="all">All statuses</option>
          <option value="reported">Reported</option>
          <option value="assigned">Assigned</option>
          <option value="investigating">Investigating</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {incidents.map((incident) => (
          <SecurityIncidentCard key={incident.id} incident={incident} />
        ))}
      </div>

      {!incidents.length && <p className="rounded-xl border border-dashed p-8 text-center text-sm text-slate-500">No incidents match these filters.</p>}
    </div>
  );
}
