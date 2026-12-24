import { AlertTriangle, ClipboardList, ShieldCheck, Users } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import SecurityStatCard from "../components/SecurityStatCard";
import { demoIncidents, demoOfficers, demoPatrols, demoVisitors, demoEmergencyAlerts, demoLostFoundItems } from "../security.data";

export default function SecurityReportsPage() {
  const metrics: Array<[string, number]> = [
    ["Total incident reports", demoIncidents.length],
    ["Unresolved incidents", demoIncidents.filter((item) => !["resolved", "closed"].includes(item.status)).length],
    ["Critical incidents", demoIncidents.filter((item) => item.severity === "critical").length],
    ["Registered security officers", demoOfficers.length],
    ["Completed patrols", demoPatrols.filter((item) => item.status === "completed").length],
    ["Missed patrols", demoPatrols.filter((item) => item.status === "missed").length],
    ["Visitor records", demoVisitors.length],
    ["Active emergency notices", demoEmergencyAlerts.filter((item) => item.status === "active").length],
    ["Lost and found records", demoLostFoundItems.length],
  ];

  return (
    <div>
      <SecuritySectionHeader title="Security Reports & Analytics" description="Summary indicators from the sample security records." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SecurityStatCard title="Incidents" value={demoIncidents.length} description="All sample incident records" icon={AlertTriangle} />
        <SecurityStatCard title="Officers" value={demoOfficers.length} description="Registered demo officers" icon={ShieldCheck} />
        <SecurityStatCard title="Visitors" value={demoVisitors.length} description="Sample visitor records" icon={Users} />
        <SecurityStatCard title="Patrols" value={demoPatrols.length} description="Sample patrol records" icon={ClipboardList} />
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border bg-white">
        <div className="border-b p-5">
          <h2 className="font-bold text-slate-900">Security operations summary</h2>
          <p className="mt-1 text-xs text-slate-500">Illustrative demo figures only.</p>
        </div>
        <div className="divide-y">
          {metrics.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
              <span className="text-slate-600">{label}</span>
              <strong className="text-slate-900">{value}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
