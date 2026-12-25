import { useMemo } from "react";
import { Banknote, Calculator, FileText, Wallet } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import HRStatCard from "../components/HRStatCard";
import { demoPayroll } from "../hr.data";
import { formatKES, getPayrollTotals } from "../hr.utils";

export default function PayrollDashboardPage() {
  const totals = useMemo(() => getPayrollTotals(demoPayroll), []);

  return (
    <div>
      <HRPageHeader title="Payroll overview" description="Review payroll totals, salary costs and processing status." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <HRStatCard label="Payroll records" value={demoPayroll.length} detail="Sample employee records" icon={FileText} />
        <HRStatCard label="Gross payroll" value={formatKES(totals.gross)} detail="Before deductions" icon={Banknote} tone="blue" />
        <HRStatCard label="Net payroll" value={formatKES(totals.net)} detail="After sample deductions" icon={Wallet} tone="emerald" />
        <HRStatCard label="Deductions" value={formatKES(totals.deductions)} detail="Illustrative only" icon={Calculator} tone="amber" />
      </div>
      <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-bold text-slate-900">Payroll period</h2>
        <p className="mt-1 text-sm text-slate-500">December 2026 · Demonstration data</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <div><p className="text-sm text-slate-500">Basic salary total</p><p className="mt-2 text-xl font-bold text-slate-900">{formatKES(demoPayroll.reduce((s, p) => s + p.basicSalary, 0))}</p></div>
          <div><p className="text-sm text-slate-500">Allowances total</p><p className="mt-2 text-xl font-bold text-slate-900">{formatKES(demoPayroll.reduce((s, p) => s + p.allowances, 0))}</p></div>
          <div><p className="text-sm text-slate-500">Payroll status</p><p className="mt-2 inline-block rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">Draft preview</p></div>
        </div>
      </section>
      <p className="mt-5 rounded-xl bg-rose-50 p-4 text-sm text-rose-800">Important: these sample salary figures and deductions are not an official payroll calculation. Statutory deductions, tax bands, pension rules and approved benefits must be implemented and verified on the server before payroll is used.</p>
    </div>
  );
}
