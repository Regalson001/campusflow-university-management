import { useState } from "react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import VisitorCard from "../components/VisitorCard";
import { demoVisitors } from "../security.data";
import type { VisitorRecord } from "../security.types";

export default function VisitorManagementPage() {
  const [visitors, setVisitors] = useState<VisitorRecord[]>(demoVisitors);

  function updateStatus(id: string, status: VisitorRecord["status"]) {
    setVisitors((current) =>
      current.map((visitor) =>
        visitor.id === id ? { ...visitor, status } : visitor,
      ),
    );
  }

  return (
    <div>
      <SecuritySectionHeader title="Visitor Management" description="Manage sample campus visitor records and movement status." />

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        {[
          ["Expected", visitors.filter((v) => v.status === "expected").length],
          ["Checked in", visitors.filter((v) => v.status === "checked_in").length],
          ["Checked out", visitors.filter((v) => v.status === "checked_out").length],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-xl border bg-white p-4">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {visitors.map((visitor) => (
          <div key={visitor.id}>
            <VisitorCard visitor={visitor} />
            <div className="mt-2 flex flex-wrap gap-2">
              <button onClick={() => updateStatus(visitor.id, "checked_in")} className="rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white">Mark checked in</button>
              <button onClick={() => updateStatus(visitor.id, "checked_out")} className="rounded-lg border px-3 py-2 text-xs font-semibold text-slate-700">Mark checked out</button>
              <button onClick={() => updateStatus(visitor.id, "denied")} className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">Mark denied</button>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-500">Use verified visitor information and approved access procedures in the production system.</p>
    </div>
  );
}
