import { Link } from "react-router-dom";
import { ArrowUpRight, FileText } from "lucide-react";
import type { Invoice } from "../finance.types";
import {
  calculateInvoiceBalance,
  formatCurrency,
  formatFinanceDate,
} from "../finance.utils";
import FinanceStatusBadge from "./FinanceStatusBadge";

interface Props {
  invoice: Invoice;
}

export default function InvoiceCard({ invoice }: Props) {
  const balance = calculateInvoiceBalance(invoice);

  const progress =
    invoice.totalAmount > 0
      ? Math.min(100, (invoice.amountPaid / invoice.totalAmount) * 100)
      : 0;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <FileText size={22} />
          </div>

          <div>
            <p className="font-bold text-slate-900">
              {invoice.invoiceNumber}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {invoice.programme}
            </p>
          </div>
        </div>

        <FinanceStatusBadge status={invoice.status} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-slate-400">Invoice amount</p>
          <p className="mt-1 font-bold text-slate-900">
            {formatCurrency(invoice.totalAmount)}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Outstanding</p>
          <p className="mt-1 font-bold text-rose-700">
            {formatCurrency(balance)}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex justify-between text-xs text-slate-500">
          <span>Payment progress</span>
          <span>{Math.round(progress)}%</span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs text-slate-400">Due date</p>
          <p className="mt-1 text-xs font-semibold text-slate-700">
            {formatFinanceDate(invoice.dueDate)}
          </p>
        </div>

        <Link
          to={`/student/invoices/${invoice.id}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900"
        >
          View invoice <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}
