import { Download, FileBarChart, Users, Wallet } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import { demoDepartments, demoPayroll, demoStaff } from "../hr.data";
import { formatKES } from "../hr.utils";

export default function HRReportsPage() {
  const active = demoStaff.filter((s) => s.status === "active").length;
  const payroll = demoPayroll.reduce((sum, p) => sum + p.netPay, 0);

  function downloadReport() {
    const rows = [
      ["Metric", "Value"],
      ["Total staff", String(demoStaff.length)],
      ["Active staff", String(active)],
      ["Departments", String(demoDepartments.length)],
      ["Demo net payroll", String(payroll)],
    ];
    const csv = rows.map((row) => row.map((v) => `"${v}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "campusflow-hr-summary.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <HRPageHeader title="HR reports" description="View a summary of workforce, department and payroll demonstration data." action={<button onClick={downloadReport} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"><Download size={16} /> Export summary</button>} />
      <div className="grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5">
          <Users className="text-indigo-600" />
          <p className="mt-4 text-sm text-slate-500">Total staff records</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{demoStaff.length}</p>
          <p className="mt-2 text-xs text-slate-500">{active} active demo records</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5">
          <FileBarChart className="text-indigo-600" />
          <p className="mt-4 text-sm text-slate-500">Departments</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{demoDepartments.length}</p>
          <p className="mt-2 text-xs text-slate-500">Configured sample departments</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5">
          <Wallet className="text-indigo-600" />
          <p className="mt-4 text-sm text-slate-500">Demo net payroll</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{formatKES(payroll)}</p>
          <p className="mt-2 text-xs text-slate-500">Illustrative only</p>
        </article>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-bold text-slate-900">Department workforce summary</h2>
        <div className="mt-5 space-y-4">
          {demoDepartments.map((department) => (
            <div key={department.id}>
              <div className="mb-2 flex justify-between gap-3 text-sm">
                <span className="font-medium text-slate-700">{department.name}</span>
                <strong className="text-slate-900">{department.staffCount}</strong>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-indigo-500" style={{ width: `${Math.min(100, department.staffCount / 30 * 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
      <p className="mt-5 text-xs text-slate-500">Reports are generated from the local sample data in this module. Production reporting should use authorized server-side queries and verified payroll records.</p>
    </div>
  );
}
