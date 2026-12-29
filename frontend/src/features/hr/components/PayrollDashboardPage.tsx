import { Wallet, Users, TrendingDown, Receipt } from "lucide-react";
import { demoPayroll } from "../hr.data";
import { calculatePayrollTotals, formatKES } from "../hr.utils";
import HRPageHeader from "../components/HRPageHeader";
import PayrollStatusBadge from "../components/PayrollStatusBadge";

export default function PayrollDashboardPage() {
  const totals = calculatePayrollTotals(demoPayroll);

  return (
    <div className="space-y-6">
      <HRPageHeader title="Payroll Dashboard" description="Review salary records, allowances, deductions and payroll totals." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          [Wallet, "Basic salaries", formatKES(totals.basic)],
          [TrendingDown, "Deductions", formatKES(totals.deductions)],
          [Receipt, "Allowances", formatKES(totals.allowances)],
          [Users, "Net payroll", formatKES(totals.net)],
        ].map(([Icon, title, value]) => {
          const StatIcon = Icon as typeof Wallet;
          return (
            <div key={String(title)} className="rounded-2xl border bg-white p-5">
              <StatIcon className="text-indigo-600" size={22} />
              <p className="mt-3 text-sm text-slate-500">{String(title)}</p>
              <p className="mt-1 text-xl font-bold text-slate-900">{String(value)}</p>
            </div>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="border-b p-5">
          <h2 className="font-bold text-slate-900">Payroll records</h2>
          <p className="mt-1 text-xs text-slate-500">Sample period: December 2026</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">Employee</th>
                <th className="p-4">Basic salary</th>
                <th className="p-4">Allowances</th>
                <th className="p-4">Deductions</th>
                <th className="p-4">Net salary</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {demoPayroll.map((item) => (
                <tr key={item.id}>
                  <td className="p-4"><p className="font-semibold">{item.staffName}</p><p className="text-xs text-slate-400">{item.department}</p></td>
                  <td className="p-4">{formatKES(item.basicSalary)}</td>
                  <td className="p-4">{formatKES(item.allowances)}</td>
                  <td className="p-4">{formatKES(item.deductions)}</td>
                  <td className="p-4 font-bold">{formatKES(item.netSalary)}</td>
                  <td className="p-4"><PayrollStatusBadge status={item.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
        The sample deductions are illustrative only. This is not a statutory payroll calculation or an approved salary payment instruction.
      </p>
    </div>
  );
}
