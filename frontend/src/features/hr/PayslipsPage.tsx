import { useState } from "react";
import { FileText, Download } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";
import { payslips } from "../hr.data";
import { formatHRKES, formatHRDate } from "../hr.utils";

export default function PayslipsPage() {
  const [selected, setSelected] = useState<string | null>(null);

  const slip = payslips.find((item) => item.id === selected);

  return (
    <div>
      <HRSectionHeader title="Payslips" description="View sample employee payslip summaries and payment details." />

      <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        These are fictional payslip examples. Real payslips must be retrieved from an authenticated employee account and generated from verified payroll records.
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {payslips.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700"><FileText size={22} /></div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.status === "paid" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{item.status}</span>
            </div>
            <h2 className="mt-4 font-bold text-slate-900">{item.period}</h2>
            <p className="mt-1 text-xs text-slate-500">{item.id} · {item.employeeNumber}</p>
            <p className="mt-4 text-xs text-slate-500">Net pay</p>
            <p className="text-2xl font-bold text-slate-900">{formatHRKES(item.netPay)}</p>
            <p className="mt-2 text-xs text-slate-500">Payment date: {formatHRDate(item.paymentDate)}</p>
            <button onClick={() => setSelected(item.id)} className="mt-5 inline-flex items-center gap-2 rounded-xl border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50">View payslip <Download size={15} /></button>
          </article>
        ))}
      </div>

      {slip && (
        <div className="mt-7 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-bold text-slate-900">Payslip details · {slip.period}</h2><button onClick={() => setSelected(null)} className="text-sm font-semibold text-slate-500">Close</button></div>
          <p className="mt-2 text-sm text-slate-500">{slip.staffName} · {slip.employeeNumber}</p>
          <div className="mt-5 divide-y divide-slate-100">
            <div className="flex justify-between py-3 text-sm"><span>Basic salary</span><span className="font-semibold">{formatHRKES(slip.basicSalary)}</span></div>
            <div className="flex justify-between py-3 text-sm"><span>Allowances</span><span className="font-semibold">{formatHRKES(slip.allowances)}</span></div>
            <div className="flex justify-between py-3 text-sm"><span>Deductions</span><span className="font-semibold">{formatHRKES(slip.deductions)}</span></div>
            <div className="flex justify-between py-4 text-base"><span className="font-bold">Net pay</span><span className="font-bold text-emerald-700">{formatHRKES(slip.netPay)}</span></div>
          </div>
          <p className="mt-3 text-xs text-slate-400">Demonstration payslip — not an official payroll document.</p>
        </div>
      )}
    </div>
  );
}
