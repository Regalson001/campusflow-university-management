import { useState } from "react";
import { Wallet, Users, CheckCircle2, Clock3 } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";
import HRStatCard from "../components/HRStatCard";
import PayrollSummaryCard from "../components/PayrollSummaryCard";
import { payrollRecords } from "../hr.data";
import { formatHRKES } from "../hr.utils";

export default function PayrollDashboardPage() {
  const [message, setMessage] = useState("");

  const gross = payrollRecords.reduce((sum, item) => sum + item.basicSalary + item.allowances, 0);
  const deductions = payrollRecords.reduce((sum, item) => sum + item.deductions, 0);
  const net = payrollRecords.reduce((sum, item) => sum + item.netPay, 0);
  const paid = payrollRecords.filter((item) => item.status === "paid").length;

  return (
    <div>
      <HRSectionHeader title="Payroll Administration" description="Review sample payroll summaries, salary records and payment statuses." />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <HRStatCard title="Payroll records" value={payrollRecords.length} description="Current demo period" icon={Users} />
        <HRStatCard title="Paid records" value={paid} description="Marked as paid in sample data" icon={CheckCircle2} color="bg-emerald-50 text-emerald-700" />
        <HRStatCard title="Pending records" value={payrollRecords.filter((item) => item.status !== "paid").length} description="Not marked paid" icon={Clock3} color="bg-amber-50 text-amber-700" />
        <HRStatCard title="Net payroll" value={formatHRKES(net)} description="Illustrative aggregate" icon={Wallet} color="bg-violet-50 text-violet-700" />
      </div>

      <div className="mb-7 grid gap-4 lg:grid-cols-3">
        <PayrollSummaryCard title="Gross pay" amount={gross} description="Basic salary plus allowances in sample records." />
        <PayrollSummaryCard title="Deductions" amount={deductions} description="Illustrative deductions from sample records." />
        <PayrollSummaryCard title="Net pay" amount={net} description="Illustrative net payroll total." />
      </div>

      <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
        Payroll is sensitive financial data. These values are fictional demonstration figures, not actual salaries or statutory payroll calculations. Do not use this screen to calculate or approve real employee payments.
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-5 py-4">Employee</th><th className="px-5 py-4">Period</th><th className="px-5 py-4">Basic salary</th><th className="px-5 py-4">Allowances</th><th className="px-5 py-4">Deductions</th><th className="px-5 py-4">Net pay</th><th className="px-5 py-4">Status</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {payrollRecords.map((record) => (
              <tr key={record.id}>
                <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-900">{record.staffName}</td>
                <td className="whitespace-nowrap px-5 py-4 text-slate-600">{record.period}</td>
                <td className="px-5 py-4">{formatHRKES(record.basicSalary)}</td>
                <td className="px-5 py-4">{formatHRKES(record.allowances)}</td>
                <td className="px-5 py-4">{formatHRKES(record.deductions)}</td>
                <td className="px-5 py-4 font-bold">{formatHRKES(record.netPay)}</td>
                <td className="px-5 py-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${record.status === "paid" ? "bg-emerald-50 text-emerald-700" : record.status === "approved" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}`}>{record.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button onClick={() => setMessage("Payroll processing is disabled in this frontend demonstration.")} className="mt-5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700">Payroll processing controls</button>
      {message && <p role="status" className="mt-3 text-sm text-blue-700">{message}</p>}
    </div>
  );
}
