import { AlertTriangle, ClipboardCheck, Footprints, Users } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import SecurityStatCard from "../components/SecurityStatCard";
import SecurityIncidentCard from "../components/SecurityIncidentCard";
import PatrolLogCard from "../components/PatrolLogCard";
import { demoIncidents, demoOfficers, demoPatrols } from "../security.data";

export default function SecurityOfficerDashboardPage() {
  const officer = demoOfficers[0];
  const assignedIncidents = demoIncidents.filter(
    (incident) => incident.assignedOfficer === officer.id,
  );
  const assignedPatrols = demoPatrols.filter(
    (patrol) => patrol.officerId === officer.id,
  );

  return (
    <div>
      <SecuritySectionHeader
        title="Security Officer Dashboard"
        description={`Welcome, ${officer.name}. Review your current security assignments.`}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SecurityStatCard title="Assigned incidents" value={assignedIncidents.length} description="Assigned to your demo account" icon={AlertTriangle} />
        <SecurityStatCard title="My patrols" value={assignedPatrols.length} description="Assigned patrol records" icon={Footprints} />
        <SecurityStatCard title="Handled incidents" value={officer.incidentsHandled} description="Illustrative historical total" icon={ClipboardCheck} />
        <SecurityStatCard title="Team officers" value={demoOfficers.length} description="Sample security team" icon={Users} />
      </div>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-bold text-slate-900">My incident assignments</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {assignedIncidents.map((incident) => (
            <SecurityIncidentCard key={incident.id} incident={incident} />
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-bold text-slate-900">My patrol schedule</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {assignedPatrols.map((patrol) => (
            <PatrolLogCard key={patrol.id} patrol={patrol} />
          ))}
        </div>
      </section>
    </div>
  );
}
