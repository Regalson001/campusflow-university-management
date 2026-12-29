import { useState } from "react";
import { FileText, Printer } from "lucide-react";
import { demoPayroll } from "../hr.data";
import { formatKES } from "../hr.utils";
import HRPageHeader from "../components/HRPageHeader";

export default function PayslipsPage() {
  const [selectedId, setSelectedId] = useState(demoPayroll[0]?.id ?? "");
  const record = demoPayroll.find((item) => item.id === selectedId);

  return (
    <div className="space-y-6">
      <HRPageHeader title="Payslips & Salary History" description="View sample monthly salary statements and payroll breakdowns." />

      <div className="rounded-2xl border bg-white p-5">
        <label className="text-sm font-semibold text-slate-700">Select employee payslip</label>
        <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} className="mt-2 w-full max-w-md rounded-lg border p-3 text-sm">
          {demoPayroll.map((item) => <option key={item.id} value={item.id}>{item.staffName} — {item.period}</option>)}
        </select>

        {record && (
          <div id="payslip-print" className="mx-auto mt-6 max-w-2xl rounded-xl border p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">CampusFlow</p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">Salary Statement</h2>
                <p className="text-sm text-slate-500">{record.period}</p>
              </div>
              <FileText className="text-indigo-600" size={32} />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-xs text-slate-500">Employee</p><p className="font-semibold">{record.staffName}</p></div>
              <div><p className="text-xs text-slate-500">Department</p><p className="font-semibold">{record.department}</p></div>
              <div><p className="text-xs text-slate-500">Payroll reference</p><p className="font-semibold">{record.id}</p></div>
              <div><p className="text-xs text-slate-500">Status</p><p className="font-semibold capitalize">{record.status}</p></div>
            </div>

            <div className="mt-6 space-y-3 border-t pt-5 text-sm">
              <div className="flex justify-between"><span>Basic salary</span><strong>{formatKES(record.basicSalary)}</strong></div>
              <div className="flex justify-between"><span>Allowances</span><strong>{formatKES(record.allowances)}</strong></div>
              <div className="flex justify-between text-rose-600"><span>Deductions (sample)</span><strong>- {formatKES(record.deductions)}</strong></div>
              <div className="flex justify-between border-t pt-4 text-lg font-bold"><span>Net salary</span><span className="text-indigo-700">{formatKES(record.netSalary)}</span></div>
            </div>
            <p className="mt-6 text-xs text-slate-400">Demonstration statement only. Not an official payslip or proof of payment.</p>
          </div>
        )}

        <button onClick={() => window.print()} className="mt-5 flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">
          <Printer size={17} /> Print payslip
        </button>
      </div>
    </div>
  );
}
