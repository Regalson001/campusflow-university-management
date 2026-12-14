import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Receipt } from "lucide-react";
import { demoPayments } from "../finance.data";
import {
  formatCurrency,
  formatFinanceDate,
} from "../finance.utils";
import FinanceStatusBadge from "../components/FinanceStatusBadge";
import FinanceEmptyState from "../components/FinanceEmptyState";

export default function PaymentDetailsPage() {
  const { paymentId } = useParams();

  const payment = demoPayments.find(
    (item) => item.id === paymentId,
  );

  if (!payment) {
    return (
      <FinanceEmptyState
        title="Payment not found"
        description="The transaction could not be found in the demonstration records."
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/student/payments"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
      >
        <ArrowLeft size={16} />
        Back to payment history
      </Link>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="bg-gradient-to-r from-slate-950 to-blue-900 px-6 py-8 text-white sm:px-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/10 p-3">
              <Receipt size={25} />
            </div>
            <div>
              <p className="text-sm text-blue-100">
                Transaction details
              </p>
              <h1 className="text-xl font-bold">
                Payment record
              </h1>
            </div>
          </div>

          <p className="mt-8 text-sm text-blue-100">
            Transaction amount
          </p>
          <p className="mt-2 text-4xl font-bold">
            {formatCurrency(payment.amount)}
          </p>
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-slate-500">
              Payment status
            </span>
            <FinanceStatusBadge status={payment.status} />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              ["Transaction reference", payment.reference],
              ["Receipt number", payment.receiptNumber ?? "Not issued"],
              ["Payment method", payment.method],
              ["Transaction date", formatFinanceDate(payment.transactionDate)],
              ["Student", payment.studentName],
              ["Registration number", payment.studentId],
              ["Description", payment.description],
              ["Phone number", payment.phoneNumber ?? "Not provided"],
            ].map(([label, value]) => (
              <div key={label} className="border-b border-slate-100 pb-3">
                <p className="text-xs text-slate-400">{label}</p>
                <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {payment.status === "paid" && (
            <div className="flex items-start gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-800">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
              <p className="text-sm leading-6">
                This demonstration record is marked as paid. An official
                receipt should only be issued after payment verification
                by the finance backend.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
