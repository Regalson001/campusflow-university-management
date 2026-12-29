import { useState } from "react";
import { Plus, CalendarDays } from "lucide-react";
import { demoLeaveRequests } from "../hr.data";
import { LEAVE_TYPES } from "../hr.constants";
import type { LeaveRequest, LeaveStatus } from "../hr.types";
import { getLeaveDays } from "../hr.utils";
import HRPageHeader from "../components/HRPageHeader";
import LeaveStatusBadge from "../components/LeaveStatusBadge";

export default function LeaveManagementPage() {
  const [requests, setRequests] = useState(demoLeaveRequests);
  const [staffName, setStaffName] = useState("");
  const [leaveType, setLeaveType] = useState(LEAVE_TYPES[0]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  function submitLeave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const days = getLeaveDays(startDate, endDate);
    if (days <= 0) return;

    const record: LeaveRequest = {
      id: `LEV-${Date.now()}`,
      staffId: "DEMO-STAFF",
      staffName,
      leaveType,
      startDate,
      endDate,
      days,
      reason,
      status: "pending",
      submittedAt: new Date().toISOString().slice(0, 10),
    };

    setRequests((current) => [record, ...current]);
    setStaffName("");
    setStartDate("");
    setEndDate("");
    setReason("");
  }

  function updateStatus(id: string, status: LeaveStatus) {
    setRequests((current) => current.map((item) => item.id === id ? { ...item, status } : item));
  }

  return (
    <div className="space-y-6">
      <HRPageHeader title="Leave Management" description="Submit, review and manage employee leave applications." />

      <form onSubmit={submitLeave} className="grid gap-3 rounded-2xl border bg-white p-5 md:grid-cols-2">
        <h2 className="font-bold md:col-span-2">Create leave request</h2>
        <input required value={staffName} onChange={(e) => setStaffName(e.target.value)} placeholder="Employee name" className="rounded-lg border p-3 text-sm" />
        <select value={leaveType} onChange={(e) => setLeaveType(e.target.value)} className="rounded-lg border p-3 text-sm">
          {LEAVE_TYPES.map((type) => <option key={type}>{type}</option>)}
        </select>
        <label className="text-xs text-slate-500">Start date<input required type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="mt-1 block w-full rounded-lg border p-3 text-sm" /></label>
        <label className="text-xs text-slate-500">End date<input required type="date" min={startDate || undefined} value={endDate} onChange={(e) => setEndDate(e.target.value)} className="mt-1 block w-full rounded-lg border p-3 text-sm" /></label>
        <textarea required value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason for leave" rows={3} className="rounded-lg border p-3 text-sm md:col-span-2" />
        <button className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 p-3 text-sm font-semibold text-white md:col-span-2"><Plus size={16} /> Submit request</button>
      </form>

      <div className="space-y-3">
        {requests.map((item) => (
          <div key={item.id} className="rounded-2xl border bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900">{item.staffName}</h3>
                <p className="text-sm text-slate-500">{item.leaveType} · {item.days} days</p>
              </div>
              <LeaveStatusBadge status={item.status} />
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1"><CalendarDays size={14} /> {item.startDate} to {item.endDate}</span>
              <span>Submitted {item.submittedAt}</span>
            </div>
            <p className="mt-3 text-sm text-slate-600">{item.reason}</p>
            {item.status === "pending" && (
              <div className="mt-4 flex gap-2">
                <button onClick={() => updateStatus(item.id, "approved")} className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white">Approve</button>
                <button onClick={() => updateStatus(item.id, "rejected")} className="rounded-lg border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600">Reject</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
