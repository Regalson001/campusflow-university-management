import { useMemo, useState } from "react";
import {
  Download,
  TrendingUp,
  Wallet,
  FileText,
  Clock,
} from "lucide-react";
import { demoInvoices, demoPayments } from "../finance.data";
import {
  calculatePaymentTotal,
  formatCurrency,
} from "../finance.utils";
import FinancePageHeader from "../components/FinancePageHeader";
import FinanceStatCard from "../components/FinanceStatCard";

export default function FinanceReportsPage() {
  const [period, setPeriod] = useState("all");

  const filteredPayments = useMemo(() => {
    if (period === "all") return demoPayments;

    const now = new Date();
    const days = Number(period);

    return demoPayments.filter((payment) => {
      const date = new Date(payment.transactionDate);
      const difference =
        (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24);

      return difference >= 0 && difference <= days;
    });
  }, [period]);

  const collected = calculatePaymentTotal(filteredPayments);

  const pending = filteredPayments
    .filter((payment) => payment.status === "pending")
    .reduce((sum, payment) => sum + payment.amount, 0);

  const invoiceValue = demoInvoices.reduce(
    (sum, invoice) => sum + invoice.totalAmount,
    0,
  );

  const outstanding = demoInvoices.reduce(
    (sum, invoice) =>
      sum + Math.max(0, invoice.totalAmount - invoice.amountPaid),
    0,
  );

  const methodTotals = [
    "M-Pesa",
    "Bank Transfer",
    "Card",
    "Cash",
    "Scholarship",
  ].map((method) => ({
    method,
    amount: filteredPayments
      .filter(
        (payment) =>
          payment.method === method && payment.status === "paid",
      )
      .reduce((sum, payment) => sum + payment.amount, 0),
  }));

  const maxMethodAmount = Math.max(
    ...methodTotals.map((item) => item.amount),
    1,
  );

  function exportReport() {
    const csv = [
      ["Metric", "Value"],
      ["Collected", collected],
      ["Pending", pending],
      ["Invoice value", invoiceValue],
      ["Outstanding", outstanding],
      ...methodTotals.map((item) => [item.method, item.amount]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "campusflow-finance-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-7">
      <FinancePageHeader
        title="Financial Reports"
        description="Monitor fee collection, outstanding balances and payment channel activity."
        eyebrow="FINANCE ADMINISTRATION"
        action={
          <button
            type="button"
            onClick={exportReport}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            <Download size={17} />
            Export report
          </button>
        }
      />

      <div className="max-w-xs">
        <label
          htmlFor="report-period"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Reporting period
        </label>

        <select
          id="report-period"
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
        >
          <option value="all">All sample records</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
          <option value="365">Last 12 months</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <FinanceStatCard
          label="Collected revenue"
          value={formatCurrency(collected)}
          icon={<TrendingUp size={21} />}
          tone="green"
        />

        <FinanceStatCard
          label="Pending payments"
          value={formatCurrency(pending)}
          icon={<Clock size={21} />}
          tone="amber"
        />

        <FinanceStatCard
          label="Invoice value"
          value={formatCurrency(invoiceValue)}
          icon={<FileText size={21} />}
          tone="blue"
        />

        <FinanceStatCard
          label="Invoice outstanding"
          value={formatCurrency(outstanding)}
          icon={<Wallet size={21} />}
          tone="purple"
        />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div>
          <h2 className="font-bold text-slate-900">
            Collections by payment method
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Successful transactions in the selected sample period.
          </p>
        </div>

        <div className="mt-7 space-y-6">
          {methodTotals.map((item) => (
            <div key={item.method}>
              <div className="mb-2 flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-slate-700">
                  {item.method}
                </span>
                <span className="text-sm font-bold text-slate-900">
                  {formatCurrency(item.amount)}
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{
                    width: `${(item.amount / maxMethodAmount) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
        These reports use hard-coded demonstration transactions and
        invoices. They are not official university financial statements.
        Production reporting must use verified server-side financial data,
        access controls and audit logs.
      </div>
    </div>
  );
}
