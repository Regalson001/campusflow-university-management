import { useMemo, useState } from "react";
import { demoInvoices } from "../finance.data";
import InvoiceCard from "../components/InvoiceCard";
import FinancePageHeader from "../components/FinancePageHeader";
import FinanceEmptyState from "../components/FinanceEmptyState";

export default function InvoicesPage() {
  const [filter, setFilter] = useState("all");

  const invoices = useMemo(
    () =>
      demoInvoices.filter(
        (invoice) =>
          filter === "all" || invoice.status === filter,
      ),
    [filter],
  );

  return (
    <div className="space-y-7">
      <FinancePageHeader
        title="My Invoices"
        description="View your university invoices, payment progress and outstanding amounts."
      />

      <div className="flex flex-wrap gap-2">
        {[
          ["all", "All invoices"],
          ["paid", "Paid"],
          ["partially_paid", "Partially paid"],
          ["unpaid", "Unpaid"],
          ["overdue", "Overdue"],
        ].map(([value, label]) => (
          <button
            type="button"
            key={value}
            onClick={() => setFilter(value)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              filter === value
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {invoices.length ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {invoices.map((invoice) => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))}
        </div>
      ) : (
        <FinanceEmptyState
          title="No invoices found"
          description="There are no invoices matching the selected status."
        />
      )}
    </div>
  );
}
