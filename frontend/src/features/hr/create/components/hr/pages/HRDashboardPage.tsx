import {
  Users, UserCheck, CalendarClock, Wallet, BriefcaseBusiness,
  ClipboardCheck, TrendingUp,
} from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import HRStatCard from "../components/HRStatCard";
import HRStatusBadge from "../components/HRStatusBadge";
import { demoLeaveRequests, demoOnboarding, demoStaff } from "../hr.data";
import { getStaffFullName } from "../hr.utils";

export default function HRDashboardPage() {
  const activeStaff = demoStaff.filter((s) => s.status === "active").length;
  const pendingLeave = demoLeaveRequests.filter(
    (r) => r.status === "pending",
  ).length;

  return (
    <div>
      <HRPageHeader
        title="HR overview"
        description="Monitor staff operations, employee welfare and human resource activities."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <HRStatCard label="Total employees" value={demoStaff.length} detail="Demo employee records" icon={Users} />
        <HRStatCard label="Active employees" value={activeStaff} detail="Currently active" icon={UserCheck} tone="emerald" />
        <HRStatCard label="Pending leave" value={pendingLeave} detail="Awaiting review" icon={CalendarClock} tone="amber" />
        <HRStatCard label="Departments" value="5" detail="Demo departments" icon={BriefcaseBusiness} tone="blue" />
      </div>

      <div className="mt-7 grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">Recent employees</h2>
              <p className="mt-1 text-sm text-slate-500">Staff directory overview</p>
            </div>
            <Users className="text-indigo-500" />
          </div>
          <div className="mt-5 divide-y divide-slate-100">
            {demoStaff.slice(0, 5).map((staff) => (
              <div key={staff.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="font-semibold text-slate-800">{getStaffFullName(staff)}</p>
                  <p className="text-sm text-slate-500">{staff.position} · {staff.departmentName}</p>
                </div>
                <HRStatusBadge status={staff.status} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Onboarding progress</h2>
          <p className="mt-1 text-sm text-slate-500">Recently recruited staff</p>
          {demoOnboarding.map((record) => (
            <div key={record.id} className="mt-5">
              <p className="font-semibold text-slate-800">{record.staffName}</p>
              <p className="mt-1 text-sm text-slate-500">{record.position}</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-indigo-600" style={{ width: `${record.progress}%` }} />
              </div>
              <p className="mt-2 text-xs text-slate-500">{record.progress}% complete</p>
            </div>
          ))}
          <div className="mt-7 rounded-xl bg-indigo-50 p-4">
            <div className="flex items-center gap-2 font-semibold text-indigo-800">
              <TrendingUp size={18} /> HR operations
            </div>
            <p className="mt-1 text-sm text-indigo-700">
              Payroll and employee records are sample data in this frontend.
            </p>
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="text-indigo-600" />
          <h2 className="font-bold text-slate-900">Pending leave requests</h2>
        </div>
        <div className="mt-4 divide-y divide-slate-100">
          {demoLeaveRequests.filter((r) => r.status === "pending").map((request) => (
            <div key={request.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-semibold text-slate-800">{request.staffName}</p>
                <p className="text-sm text-slate-500">{request.type} · {request.days} days</p>
              </div>
              <HRStatusBadge status={request.status} />
            </div>
          ))}
        </div>
        <div className="sr-only"><Wallet /></div>
      </section>
    </div>
  );
}
