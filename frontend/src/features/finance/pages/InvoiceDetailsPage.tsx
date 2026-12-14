import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Printer } from "lucide-react";
import { demoInvoices } from "../finance.data";
import {
  calculateInvoiceBalance,
  formatCurrency,
  formatFinanceDate,
} from "../finance.utils";
import FinanceStatusBadge from "../components/FinanceStatusBadge";
import FinanceEmptyState from "../components/FinanceEmptyState";

export default function InvoiceDetailsPage() {
  const { invoiceId } = useParams();

  const invoice = demoInvoices.find(
    (item) => item.id === invoiceId,
  );

  if (!invoice) {
    return (
      <FinanceEmptyState
        title="Invoice not found"
        description="The requested invoice is not available in the demonstration records."
      />
    );
  }

  const balance = calculateInvoiceBalance(invoice);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/student/invoices"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
        >
          <ArrowLeft size={16} />
          Back to invoices
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Printer size={16} />
          Print
        </button>
      </div>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-5 border-b border-slate-100 pb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              CampusFlow University
            </p>
            <h1 className="mt-3 text-2xl font-bold text-slate-950">
              Fee Invoice
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {invoice.invoiceNumber}
            </p>
          </div>

          <FinanceStatusBadge status={invoice.status} />
        </div>

        <div className="grid grid-cols-1 gap-6 py-7 sm:grid-cols-2">
          <div>
            <p className="text-xs text-slate-400">Billed to</p>
            <p className="mt-2 font-bold text-slate-900">
              {invoice.studentName}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {invoice.studentId}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {invoice.programme}
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-xs text-slate-400">Issue date</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {formatFinanceDate(invoice.issueDate)}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Due date</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {formatFinanceDate(invoice.dueDate)}
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200">
          <div className="grid grid-cols-[1fr_auto] bg-slate-50 px-4 py-3 text-xs font-bold uppercase text-slate-500">
            <span>Description</span>
            <span>Amount</span>
          </div>

          <div className="grid grid-cols-[1fr_auto] gap-4 px-4 py-5 text-sm">
            <span className="text-slate-700">
              {invoice.description}
            </span>
            <span className="font-bold text-slate-900">
              {formatCurrency(invoice.totalAmount)}
            </span>
          </div>
        </div>

        <div className="ml-auto mt-7 max-w-sm space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Invoice total</span>
            <span className="font-semibold text-slate-900">
              {formatCurrency(invoice.totalAmount)}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Amount paid</span>
            <span className="font-semibold text-emerald-700">
              {formatCurrency(invoice.amountPaid)}
            </span>
          </div>

          <div className="flex justify-between border-t border-slate-200 pt-4">
            <span className="font-bold text-slate-900">
              Balance due
            </span>
            <span className="text-xl font-bold text-rose-700">
              {formatCurrency(balance)}
            </span>
          </div>
        </div>

        <p className="mt-9 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-400">
          Demonstration invoice. Official invoices must be generated
          and validated by the university finance system.
        </p>
      </article>
    </div>
  );
}
