import { AlertTriangle, Footprints, ShieldCheck, Users } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import SecurityStatCard from "../components/SecurityStatCard";
import IncidentSeverityBadge from "../components/IncidentSeverityBadge";
import IncidentStatusBadge from "../components/IncidentStatusBadge";
import { demoEmergencyAlerts, demoIncidents, demoOfficers, demoPatrols, demoVisitors } from "../security.data";
import { getCriticalIncidentCount, getOpenIncidentCount } from "../security.utils";

export default function AdminSecurityDashboardPage() {
  const activeVisitors = demoVisitors.filter((visitor) => visitor.status === "checked_in").length;
  const activePatrols = demoPatrols.filter((patrol) => patrol.status === "in_progress").length;

  return (
    <div>
      <SecuritySectionHeader title="Campus Security Administration" description="Monitor security incidents, officers, visitors, patrols and emergency notices." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SecurityStatCard title="Open incidents" value={getOpenIncidentCount(demoIncidents)} description="Unresolved sample incidents" icon={AlertTriangle} />
        <SecurityStatCard title="Critical incidents" value={getCriticalIncidentCount(demoIncidents)} description="Critical unresolved records" icon={ShieldCheck} />
        <SecurityStatCard title="Security officers" value={demoOfficers.length} description="Sample team members" icon={Users} />
        <SecurityStatCard title="Visitors on campus" value={activeVisitors} description="Sample checked-in visitors" icon={Footprints} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-2xl border bg-white p-5">
          <h2 className="font-bold text-slate-900">Recent incident register</h2>
          <div className="mt-4 space-y-4">
            {demoIncidents.map((incident) => (
              <div key={incident.id} className="border-b border-slate-100 pb-4 last:border-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-slate-800">{incident.title}</p>
                  <IncidentSeverityBadge severity={incident.severity} />
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-xs text-slate-500">{incident.location} · {incident.reportedAt}</p>
                  <IncidentStatusBadge status={incident.status} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <div className="rounded-2xl border bg-white p-5">
            <h2 className="font-bold text-slate-900">Security operations</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p>Officers currently on duty: <strong>{demoOfficers.filter((officer) => officer.status === "on_duty").length}</strong></p>
              <p>Patrols in progress: <strong>{activePatrols}</strong></p>
              <p>Visitors checked in: <strong>{activeVisitors}</strong></p>
              <p>Active emergency notices: <strong>{demoEmergencyAlerts.filter((alert) => alert.status === "active").length}</strong></p>
            </div>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h2 className="font-bold text-amber-900">Operational reminder</h2>
            <p className="mt-2 text-sm leading-6 text-amber-800">Demo dashboard indicators are not live monitoring data. Verify all emergencies and incident reports through authorized institutional channels.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
