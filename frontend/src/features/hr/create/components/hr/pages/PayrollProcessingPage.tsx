import { useState } from "react";
import { Calculator, LockKeyhole } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import HRStatusBadge from "../components/HRStatusBadge";
import { demoPayroll } from "../hr.data";
import { formatKES } from "../hr.utils";
import type { PayrollRecord } from "../hr.types";

export default function PayrollProcessingPage() {
  const [records, setRecords] = useState(demoPayroll);

  function markProcessing() {
    setRecords((current) => current.map((record) => ({
      ...record,
      status: record.status === "draft" ? "processing" : record.status,
    })));
  }

  return (
    <div>
      <HRPageHeader title="Payroll processing" description="Review draft payroll entries and prepare a payroll run." />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-center gap-3">
          <LockKeyhole className="text-amber-700" />
          <div>
            <p className="font-semibold text-amber-900">Demo processing mode</p>
            <p className="text-sm text-amber-800">No bank payments or statutory submissions will occur.</p>
          </div>
        </div>
        <button onClick={markProcessing} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">
          <Calculator size={16} /> Prepare payroll
        </button>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Basic salary</th>
              <th className="px-5 py-4">Allowances</th>
              <th className="px-5 py-4">Deductions</th>
              <th className="px-5 py-4">Net pay</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.map((record: PayrollRecord) => (
              <tr key={record.id}>
                <td className="px-5 py-4"><p className="font-semibold text-slate-800">{record.staffName}</p><p className="text-xs text-slate-500">{record.department}</p></td>
                <td className="px-5 py-4">{formatKES(record.basicSalary)}</td>
                <td className="px-5 py-4">{formatKES(record.allowances)}</td>
                <td className="px-5 py-4">{formatKES(record.deductions)}</td>
                <td className="px-5 py-4 font-bold text-slate-900">{formatKES(record.netPay)}</td>
                <td className="px-5 py-4"><HRStatusBadge status={record.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-slate-500">The Prepare payroll action only changes local demo status. Actual payroll requires server-side authorization, validation, approvals, immutable audit records and a secure payment provider integration.</p>
    </div>
  );
}
