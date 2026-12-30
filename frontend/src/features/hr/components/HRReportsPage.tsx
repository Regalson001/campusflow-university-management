import { useMemo } from "react";
import { Users, Building2, Wallet, CalendarDays, Download } from "lucide-react";
import {
  demoStaff,
  demoDepartments,
  demoLeaveRequests,
  demoPayroll,
} from "../hr.data";
import { formatKES } from "../hr.utils";
import HRPageHeader from "../components/HRPageHeader";

export default function HRReportsPage() {
  const payrollTotal = demoPayroll.reduce((sum, item) => sum + item.netSalary, 0);
  const pendingLeave = demoLeaveRequests.filter((item) => item.status === "pending").length;

  const departmentStats = useMemo(() => (
    demoDepartments.map((department) => ({
      name: department.name,
      staff: demoStaff.filter((item) => item.department === department.name).length,
    }))
  ), []);

  function exportCsv() {
    const rows = [
      ["Staff Number", "Name", "Department", "Position", "Employment Type", "Status"],
      ...demoStaff.map((staff) => [
        staff.staffNumber,
        `${staff.firstName} ${staff.lastName}`,
        staff.department,
        staff.position,
        staff.employmentType,
        staff.status,
      ]),
    ];

    const csv = rows
      .map((row) => row.map((value) => `"${value.replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "campusflow-hr-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const metrics = [
    [Users, "Total staff", demoStaff.length],
    [Building2, "Departments", demoDepartments.length],
    [CalendarDays, "Pending leave", pendingLeave],
    [Wallet, "Sample net payroll", formatKES(payrollTotal)],
  ] as const;

  return (
    <div className="space-y-6">
      <HRPageHeader
        title="HR Reports & Analytics"
        description="Review staffing distribution, employee administration and sample payroll indicators."
        action={
          <button onClick={exportCsv} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">
            <Download size={17} /> Export staff CSV
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([Icon, title, value]) => (
          <div key={title} className="rounded-2xl border bg-white p-5">
            <Icon size={22} className="text-indigo-600" />
            <p className="mt-3 text-sm text-slate-500">{title}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border bg-white p-5">
        <h2 className="font-bold text-slate-900">Staff distribution by department</h2>
        <div className="mt-5 space-y-4">
          {departmentStats.map((item) => {
            const percentage = demoStaff.length ? (item.staff / demoStaff.length) * 100 : 0;
            return (
              <div key={item.name}>
                <div className="mb-2 flex justify-between gap-3 text-sm">
                  <span className="font-medium text-slate-700">{item.name}</span>
                  <span className="text-slate-500">{item.staff} sample records</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-indigo-600" style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border bg-white p-5">
        <h2 className="font-bold text-slate-900">Employment status summary</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(["active", "on_leave", "suspended", "inactive"] as const).map((status) => {
            const count = demoStaff.filter((item) => item.status === status).length;
            return (
              <div key={status} className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs capitalize text-slate-500">{status.replace("_", " ")}</p>
                <p className="mt-1 text-xl font-bold text-slate-900">{count}</p>
              </div>
            );
          })}
        </div>
      </section>

      <p className="text-xs text-slate-500">
        These analytics are generated from fictional sample records. Exported data is not an official HR report.
      </p>
    </div>
  );
}
