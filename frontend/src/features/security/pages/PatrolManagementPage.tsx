import { useState } from "react";
import { CheckCircle2, Footprints } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import PatrolLogCard from "../components/PatrolLogCard";
import { demoPatrols } from "../security.data";

export default function PatrolManagementPage() {
  const [statuses, setStatuses] = useState<Record<string, string>>(
    Object.fromEntries(demoPatrols.map((patrol) => [patrol.id, patrol.status])),
  );

  function updateStatus(id: string, status: string) {
    setStatuses((current) => ({ ...current, [id]: status }));
  }

  return (
    <div>
      <SecuritySectionHeader
        title="Patrol Management"
        description="Review patrol assignments and update demonstration patrol progress."
      />

      <div className="mb-6 flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
        <Footprints size={20} />
        Patrol completion in this interface is illustrative. Real patrol verification requires authenticated officer records and appropriate verification mechanisms.
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {demoPatrols.map((patrol) => {
          const status = statuses[patrol.id] ?? patrol.status;

          return (
            <div key={patrol.id}>
              <PatrolLogCard patrol={{ ...patrol, status: status as typeof patrol.status }} />
              <div className="mt-2 flex gap-2">
                <button onClick={() => updateStatus(patrol.id, "in_progress")} className="rounded-lg border px-3 py-2 text-xs font-semibold text-blue-700">Start patrol</button>
                <button onClick={() => updateStatus(patrol.id, "completed")} className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white"><CheckCircle2 size={14} /> Complete</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
