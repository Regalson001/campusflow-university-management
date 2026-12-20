import { useState, type FormEvent } from "react";
import { CalendarDays } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";
import LeaveStatusBadge from "../components/LeaveStatusBadge";
import { leaveRequests } from "../hr.data";
import { LEAVE_TYPES, HR_DEMO_EMPLOYEE } from "../hr.constants";
import { formatHRDate } from "../hr.utils";

export default function LeaveManagementPage() {
  const [leaveType, setLeaveType] = useState("annual");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (endDate < startDate) {
      setMessage("The end date must be on or after the start date.");
      return;
    }

    setMessage("Demo leave application submitted locally. It has not been sent for official approval.");
    setStartDate("");
    setEndDate("");
    setReason("");
  }

  const myRequests = leaveRequests.filter((item) => item.staffId === HR_DEMO_EMPLOYEE.id);

  return (
    <div>
      <HRSectionHeader title="Leave Management" description="Submit leave requests and review your sample leave history." />

      <form onSubmit={submit} className="mb-7 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3"><CalendarDays className="text-blue-600" size={22} /><h2 className="font-bold text-slate-900">New leave application</h2></div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-slate-600">Leave type<select value={leaveType} onChange={(event) => setLeaveType(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">{LEAVE_TYPES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
          <label className="text-sm text-slate-600">Employee<input readOnly value={HR_DEMO_EMPLOYEE.name} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3" /></label>
          <label className="text-sm text-slate-600">Start date<input required type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
          <label className="text-sm text-slate-600">End date<input required min={startDate || undefined} type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
          <label className="text-sm text-slate-600 sm:col-span-2">Reason<textarea required minLength={5} value={reason} onChange={(event) => setReason(event.target.value)} rows={3} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" placeholder="Provide a brief reason for your leave..." /></label>
        </div>
        <button className="mt-4 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white">Submit demo request</button>
        {message && <p role="status" className="mt-3 text-sm text-blue-700">{message}</p>}
      </form>

      <h2 className="mb-4 font-bold text-slate-900">My leave history</h2>
      <div className="space-y-3">
        {myRequests.map((item) => (
          <article key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5">
            <div><p className="font-semibold capitalize text-slate-900">{item.leaveType} leave · {item.days} days</p><p className="mt-1 text-sm text-slate-500">{formatHRDate(item.startDate)} – {formatHRDate(item.endDate)}</p><p className="mt-1 text-xs text-slate-400">{item.id}</p></div>
            <LeaveStatusBadge status={item.status} />
          </article>
        ))}
        {myRequests.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">No sample leave requests.</p>}
      </div>
    </div>
  );
}
