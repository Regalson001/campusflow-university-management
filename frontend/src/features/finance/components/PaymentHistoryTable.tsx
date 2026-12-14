import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Payment } from "../finance.types";
import {
  formatCurrency,
  formatFinanceDate,
} from "../finance.utils";
import FinanceStatusBadge from "./FinanceStatusBadge";

interface Props {
  payments: Payment[];
}

export default function PaymentHistoryTable({ payments }: Props) {
  if (!payments.length) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        No payment records found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-4">Transaction</th>
            <th className="px-5 py-4">Date</th>
            <th className="px-5 py-4">Method</th>
            <th className="px-5 py-4">Amount</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Details</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {payments.map((payment) => (
            <tr key={payment.id} className="hover:bg-slate-50">
              <td className="px-5 py-4">
                <p className="font-semibold text-slate-900">
                  {payment.description}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {payment.reference}
                </p>
              </td>

              <td className="px-5 py-4 text-slate-500">
                {formatFinanceDate(payment.transactionDate)}
              </td>

              <td className="px-5 py-4 text-slate-600">
                {payment.method}
              </td>

              <td className="px-5 py-4 font-semibold text-slate-900">
                {formatCurrency(payment.amount)}
              </td>

              <td className="px-5 py-4">
                <FinanceStatusBadge status={payment.status} />
              </td>

              <td className="px-5 py-4">
                <Link
                  to={`/student/payments/${payment.id}`}
                  aria-label={`View payment ${payment.reference}`}
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-900"
                >
                  View <ArrowUpRight size={15} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
