import {
  Users,
  Building2,
  CalendarDays,
  Wallet,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  demoStaff,
  demoDepartments,
  demoLeaveRequests,
  demoPayroll,
  demoApplications,
} from "../hr.data";
import HRStatCard from "../components/HRStatCard";
import HRPageHeader from "../components/HRPageHeader";
import LeaveStatusBadge from "../components/LeaveStatusBadge";
import { formatKES } from "../hr.utils";

export default function HRDashboardPage() {
  const navigate = useNavigate();
  const activeStaff = demoStaff.filter((staff) => staff.status === "active").length;
  const pendingLeave = demoLeaveRequests.filter((item) => item.status === "pending").length;
  const payrollTotal = demoPayroll.reduce((sum, item) => sum + item.netSalary, 0);

  const shortcuts = [
    ["Staff Directory", "/admin/hr/staff"],
    ["Recruitment", "/admin/hr/recruitment"],
    ["Leave Management", "/admin/hr/leave"],
    ["Payroll", "/admin/hr/payroll"],
    ["Performance", "/admin/hr/performance"],
    ["HR Reports", "/admin/hr/reports"],
  ];

  return (
    <div className="space-y-8">
      <HRPageHeader
        title="Human Resources Dashboard"
        description="Monitor university staffing, employee administration, leave and payroll operations."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <HRStatCard title="Total staff" value={demoStaff.length} description="Sample employee records" icon={Users} />
        <HRStatCard title="Active staff" value={activeStaff} description="Currently active in sample data" icon={TrendingUp} />
        <HRStatCard title="Departments" value={demoDepartments.length} description="Departments represented" icon={Building2} />
        <HRStatCard title="Pending leave" value={pendingLeave} description="Awaiting review" icon={CalendarDays} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border bg-white p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Recent leave requests</h2>
            <button onClick={() => navigate("/admin/hr/leave")} className="text-sm font-semibold text-indigo-600">View all</button>
          </div>
          <div className="mt-4 divide-y">
            {demoLeaveRequests.map((leave) => (
              <div key={leave.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="font-semibold text-slate-800">{leave.staffName}</p>
                  <p className="text-xs text-slate-500">{leave.leaveType} · {leave.days} days</p>
                </div>
                <LeaveStatusBadge status={leave.status} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-5">
          <h2 className="font-bold text-slate-900">HR quick access</h2>
          <div className="mt-4 space-y-2">
            {shortcuts.map(([label, path]) => (
              <button
                key={path}
                onClick={() => navigate(path)}
                className="flex w-full items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {label}<ArrowRight size={16} />
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-5">
          <Wallet className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Demonstration payroll total</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{formatKES(payrollTotal)}</p>
          <p className="mt-2 text-xs text-slate-400">Based on the sample payroll records.</p>
        </div>
        <div className="rounded-2xl border bg-white p-5">
          <Users className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Recruitment applications</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{demoApplications.length}</p>
          <p className="mt-2 text-xs text-slate-400">Applications in the sample dataset.</p>
        </div>
      </div>
    </div>
  );
}
