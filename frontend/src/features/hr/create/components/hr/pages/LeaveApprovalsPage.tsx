import { useState } from "react";
import { Check, X } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import HRStatusBadge from "../components/HRStatusBadge";
import { demoLeaveRequests } from "../hr.data";
import type { LeaveRequest, LeaveStatus } from "../hr.types";
import { formatHRDate } from "../hr.utils";

export default function LeaveApprovalsPage() {
  const [requests, setRequests] = useState(demoLeaveRequests);

  function updateStatus(id: string, status: LeaveStatus) {
    setRequests((current) => current.map((request) =>
      request.id === id ? { ...request, status } : request,
    ));
  }

  const pending = requests.filter((request) => request.status === "pending");

  return (
    <div>
      <HRPageHeader title="Leave approvals" description="Review pending leave requests and record an approval decision." />
      <div className="mb-5 rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">
        Demo approval actions only update local page state. Real leave approval must be authorized and recorded by the backend.
      </div>
      <div className="space-y-4">
        {pending.map((request: LeaveRequest) => (
          <article key={request.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">{request.staffName}</h2>
                <p className="mt-1 text-sm text-slate-500">{request.department} · {request.type} leave</p>
              </div>
              <HRStatusBadge status={request.status} />
            </div>
            <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-3">
              <p>From: <strong>{formatHRDate(request.startDate)}</strong></p>
              <p>To: <strong>{formatHRDate(request.endDate)}</strong></p>
              <p>Duration: <strong>{request.days} days</strong></p>
            </div>
            <p className="mt-3 text-sm text-slate-600">{request.reason}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button onClick={() => updateStatus(request.id, "approved")} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"><Check size={16} /> Approve</button>
              <button onClick={() => updateStatus(request.id, "rejected")} className="inline-flex items-center gap-2 rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-700"><X size={16} /> Reject</button>
            </div>
          </article>
        ))}
        {!pending.length && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <Check className="mx-auto text-emerald-600" size={28} />
            <p className="mt-3 font-semibold text-slate-800">No pending leave requests</p>
            <p className="mt-1 text-sm text-slate-500">All displayed requests have been reviewed.</p>
          </div>
        )}
      </div>
    </div>
  );
}
