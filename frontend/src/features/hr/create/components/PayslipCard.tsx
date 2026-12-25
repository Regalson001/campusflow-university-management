import { Download, FileText } from "lucide-react";
import type { PayrollRecord } from "../hr.types";
import { formatKES } from "../hr.utils";
import HRStatusBadge from "./HRStatusBadge";

interface PayslipCardProps {
  record: PayrollRecord;
}

export default function PayslipCard({ record }: PayslipCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <FileText size={22} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{record.period}</h3>
            <p className="text-sm text-slate-500">{record.staffName}</p>
          </div>
        </div>
        <HRStatusBadge status={record.status} />
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-xs text-slate-500">Net pay</p>
        <p className="mt-1 text-2xl font-bold text-slate-900">
          {formatKES(record.netPay)}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-slate-500">Gross pay</p>
          <p className="mt-1 font-semibold text-slate-800">
            {formatKES(record.grossPay)}
          </p>
        </div>
        <div>
          <p className="text-slate-500">Deductions</p>
          <p className="mt-1 font-semibold text-slate-800">
            {formatKES(record.deductions)}
          </p>
        </div>
      </div>

      <button
        type="button"
        disabled={record.status !== "completed"}
        onClick={() =>
          window.alert("Payslip PDF generation will be connected to the backend.")
        }
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Download size={16} /> Download payslip
      </button>
    </article>
  );
}
