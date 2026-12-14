import { useMemo, useState } from "react";
import { Download, Wallet } from "lucide-react";
import { demoPayments } from "../finance.data";
import {
  calculatePaymentTotal,
  filterPayments,
  formatCurrency,
} from "../finance.utils";
import FinancePageHeader from "../components/FinancePageHeader";
import FinanceStatCard from "../components/FinanceStatCard";
import FinanceFilters from "../components/FinanceFilters";
import PaymentHistoryTable from "../components/PaymentHistoryTable";

export default function PaymentHistoryPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(
    () => filterPayments(demoPayments, query, status),
    [query, status],
  );

  const paidTotal = calculatePaymentTotal(demoPayments);
  const pendingTotal = demoPayments
    .filter((payment) => payment.status === "pending")
    .reduce((sum, payment) => sum + payment.amount, 0);

  function exportPayments() {
    const headings = [
      "Reference",
      "Description",
      "Date",
      "Method",
      "Amount",
      "Status",
    ];

    const rows = filtered.map((payment) => [
      payment.reference,
      payment.description,
      payment.transactionDate,
      payment.method,
      payment.amount,
      payment.status,
    ]);

    const csv = [headings, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "campusflow-payment-history.csv";
    anchor.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-7">
      <FinancePageHeader
        title="Payment History"
        description="Review previous transactions, monitor payment statuses and export your payment records."
        action={
          <button
            type="button"
            onClick={exportPayments}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            <Download size={17} />
            Export CSV
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FinanceStatCard
          label="Successful payments"
          value={formatCurrency(paidTotal)}
          description="Total of successful sample transactions."
          icon={<Wallet size={21} />}
          tone="green"
        />

        <FinanceStatCard
          label="Pending payments"
          value={formatCurrency(pendingTotal)}
          description="Transactions awaiting confirmation."
          icon={<Wallet size={21} />}
          tone="amber"
        />
      </div>

      <div className="space-y-4">
        <FinanceFilters
          query={query}
          status={status}
          onQueryChange={setQuery}
          onStatusChange={setStatus}
        />

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <PaymentHistoryTable payments={filtered} />
        </div>
      </div>
    </div>
  );
}
