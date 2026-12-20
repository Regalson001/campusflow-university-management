import { useState } from "react";
import HRSectionHeader from "../components/HRSectionHeader";
import LeaveStatusBadge from "../components/LeaveStatusBadge";
import { leaveRequests } from "../hr.data";
import { formatHRDate } from "../hr.utils";

export default function LeaveApprovalsPage() {
  const [decisions, setDecisions] = useState<Record<string, "approved" | "rejected">>({});
  const [message, setMessage] = useState("");

  const pending = leaveRequests.filter((item) => item.status === "pending");

  function decide(id: string, decision: "approved" | "rejected") {
    setDecisions((current) => ({ ...current, [id]: decision }));
    setMessage(`${id} marked ${decision} in local demo state. No official approval was recorded.`);
  }

  return (
    <div>
      <HRSectionHeader title="Leave Approvals" description="Review staff leave applications and record demonstration decisions." />

      <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        Approval actions on this page are demonstrations only. Real leave approvals require authenticated roles, server-side policy checks and an audit trail.
      </div>

      <div className="space-y-4">
        {pending.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><p className="text-xs font-bold uppercase tracking-wide text-blue-600">{item.id}</p><h2 className="mt-1 text-lg font-bold text-slate-900">{item.staffName}</h2><p className="mt-1 text-sm text-slate-500">{item.department} · {item.leaveType} leave</p></div>
              <LeaveStatusBadge status={decisions[item.id] ?? item.status} />
            </div>
            <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
              <p>Start: {formatHRDate(item.startDate)}</p><p>End: {formatHRDate(item.endDate)}</p><p>Duration: {item.days} days</p>
            </div>
            <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">{item.reason}</p>
            {!decisions[item.id] && <div className="mt-4 flex flex-wrap gap-2"><button onClick={() => decide(item.id, "approved")} className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">Approve demo</button><button onClick={() => decide(item.id, "rejected")} className="rounded-xl border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700">Reject demo</button></div>}
          </article>
        ))}
      </div>
      {message && <p role="status" className="mt-4 rounded-xl bg-blue-50 p-3 text-sm text-blue-800">{message}</p>}
      {pending.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">No pending leave requests.</p>}
    </div>
  );
}
