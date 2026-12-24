import { AlertTriangle, Bell, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import SecurityStatCard from "../components/SecurityStatCard";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import SecurityIncidentCard from "../components/SecurityIncidentCard";
import { SECURITY_EMERGENCY_NOTICE } from "../security.constants";
import { demoEmergencyContacts, demoIncidents } from "../security.data";
import { getOpenIncidentCount } from "../security.utils";

export default function StudentSecurityDashboardPage() {
  const studentIncidents = demoIncidents.filter(
    (incident) => incident.reporterId === "CS/2026/001",
  );

  return (
    <div>
      <SecuritySectionHeader
        title="Campus Safety & Security"
        description="Access campus safety information, emergency contacts and incident reporting."
      />

      <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 text-red-700" size={22} />
          <div>
            <h2 className="font-bold text-red-900">Emergency information</h2>
            <p className="mt-1 text-sm leading-6 text-red-800">{SECURITY_EMERGENCY_NOTICE}</p>
            <a href="tel:+254700111000" className="mt-3 inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white">
              <Phone size={15} /> Call sample campus contact
            </a>
            <p className="mt-2 text-xs text-red-700">The displayed contact is demonstration data. Verify actual institutional contacts before relying on them.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SecurityStatCard title="Open incidents" value={getOpenIncidentCount(demoIncidents)} description="All sample incident records" icon={AlertTriangle} />
        <SecurityStatCard title="My reports" value={studentIncidents.length} description="Reports under your demo profile" icon={ShieldCheck} />
        <SecurityStatCard title="Emergency contacts" value={demoEmergencyContacts.length} description="Published sample contacts" icon={Phone} />
        <SecurityStatCard title="Safety updates" value={1} description="Sample active alert" icon={Bell} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Recent security incidents</h2>
            <Link to="/student/security/report-incident" className="text-sm font-semibold text-blue-700">Report incident</Link>
          </div>
          <div className="space-y-4">
            {demoIncidents.slice(0, 2).map((incident) => (
              <SecurityIncidentCard key={incident.id} incident={incident} />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-5">
          <h2 className="font-bold text-slate-900">Safety quick links</h2>
          <div className="mt-4 space-y-3">
            {[
              { label: "Emergency contacts", path: "/student/security/emergency-contacts" },
              { label: "Report an incident", path: "/student/security/report-incident" },
              { label: "Lost and found", path: "/student/security/lost-and-found" },
            ].map((item) => (
              <Link key={item.path} to={item.path} className="block rounded-xl border border-slate-200 p-4 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50">
                {item.label} →
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
