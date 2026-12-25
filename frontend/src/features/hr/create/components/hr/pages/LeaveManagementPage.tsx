import { useState } from "react";
import { CalendarDays, Plus } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import LeaveRequestCard from "../components/LeaveRequestCard";
import { demoLeaveRequests } from "../hr.data";

export default function LeaveManagementPage() {
  const [filter, setFilter] = useState("all");
  const requests = demoLeaveRequests.filter((request) =>
    filter === "all" ? true : request.status === filter,
  );

  return (
    <div>
      <HRPageHeader
        title="Leave management"
        description="Review staff leave applications, leave categories and request status."
        action={<button onClick={() => window.alert("Staff leave submission form will be connected to the employee portal.")} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={16} /> New request</button>}
      />
      <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <CalendarDays className="text-indigo-600" />
        <span className="text-sm font-semibold text-slate-700">Filter requests</span>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="ml-auto rounded-xl border border-slate-200 px-3 py-2 text-sm">
          <option value="all">All requests</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {requests.map((request) => <LeaveRequestCard key={request.id} request={request} />)}
      </div>
      {!requests.length && <p className="rounded-xl border border-dashed p-8 text-center text-sm text-slate-500">No requests in this category.</p>}
    </div>
  );
}
