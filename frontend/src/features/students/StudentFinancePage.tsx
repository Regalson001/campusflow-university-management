
import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  CreditCard,
  FileText,
  Receipt,
  Wallet,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { invoices, type Invoice } from "@/features/student/student.data";

const money = new Intl.NumberFormat("en-KE", {
  style: "currency",
  currency: "KES",
  maximumFractionDigits: 0,
});

const statusTone = {
  Paid: "green",
  Pending: "amber",
  Overdue: "red",
} as const;

export default function StudentFinancePage() {
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [showPaymentInfo, setShowPaymentInfo] = useState(false);

  const totals = useMemo(() => {
    const paid = invoices
      .filter((invoice) => invoice.status === "Paid")
      .reduce((sum, invoice) => sum + invoice.amount, 0);

    const outstanding = invoices
      .filter((invoice) => invoice.status !== "Paid")
      .reduce((sum, invoice) => sum + invoice.amount, 0);

    return { paid, outstanding };
  }, []);

  function downloadStatement() {
    const lines = [
      ["Reference", "Description", "Invoice Date", "Due Date", "Amount (KES)", "Status"],
      ...invoices.map((invoice) => [
        invoice.reference,
        invoice.description,
        invoice.date,
        invoice.dueDate,
        String(invoice.amount),
        invoice.status,
      ]),
    ];

    const csv = lines
      .map((line) =>
        line.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "campusflow-fee-statement.csv";
    anchor.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge tone="blue">Student accounts</Badge>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Fees and payments
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review your fee statement, invoices and payment records.
          </p>
        </div>

        <button
          type="button"
          onClick={downloadStatement}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowDownToLine className="h-4 w-4" />
          Download statement
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Wallet className="h-5 w-5" />
          </span>
          <p className="mt-4 text-xs font-medium text-slate-500">
            Total outstanding
          </p>
          <p className="mt-2 text-2xl font-extrabold text-slate-950">
            {money.format(totals.outstanding)}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Unpaid demo invoices
          </p>
        </Card>

        <Card>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Receipt className="h-5 w-5" />
          </span>
          <p className="mt-4 text-xs font-medium text-slate-500">
            Recorded payments
          </p>
          <p className="mt-2 text-2xl font-extrabold text-slate-950">
            {money.format(totals.paid)}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Paid demo invoices
          </p>
        </Card>

        <Card>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <FileText className="h-5 w-5" />
          </span>
          <p className="mt-4 text-xs font-medium text-slate-500">
            Total invoices
          </p>
          <p className="mt-2 text-2xl font-extrabold text-slate-950">
            {invoices.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Sample account records
          </p>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-900">Fee statement</h2>
            <p className="mt-1 text-xs text-slate-500">
              Individual invoice and account entries.
            </p>
          </div>
          <Button
            size="sm"
            leftIcon={<CreditCard className="h-4 w-4" />}
            onClick={() => setShowPaymentInfo(true)}
          >
            Payment options
          </Button>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="px-3 py-3">Invoice</th>
                <th className="px-3 py-3">Description</th>
                <th className="px-3 py-3">Due date</th>
                <th className="px-3 py-3">Amount</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Details</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-b border-slate-50 text-sm last:border-0"
                >
                  <td className="px-3 py-4 font-semibold text-slate-800">
                    {invoice.reference}
                  </td>
                  <td className="px-3 py-4 text-slate-600">
                    {invoice.description}
                  </td>
                  <td className="px-3 py-4 text-slate-500">
                    {new Date(`${invoice.dueDate}T00:00:00`).toLocaleDateString(
                      "en-KE",
                      { day: "numeric", month: "short", year: "numeric" },
                    )}
                  </td>
                  <td className="px-3 py-4 font-bold text-slate-800">
                    {money.format(invoice.amount)}
                  </td>
                  <td className="px-3 py-4">
                    <Badge tone={statusTone[invoice.status]}>
                      {invoice.status}
                    </Badge>
                  </td>
                  <td className="px-3 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedInvoice(invoice)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={Boolean(selectedInvoice)}
        onClose={() => setSelectedInvoice(null)}
        title="Invoice details"
        description={selectedInvoice?.reference}
      >
        {selectedInvoice && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Payment status</span>
              <Badge tone={statusTone[selectedInvoice.status]}>
                {selectedInvoice.status}
              </Badge>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Invoice amount</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {money.format(selectedInvoice.amount)}
              </p>
            </div>
            <p className="text-sm text-slate-700">
              <strong>Description:</strong> {selectedInvoice.description}
            </p>
            <p className="text-sm text-slate-700">
              <strong>Invoice date:</strong> {selectedInvoice.date}
            </p>
            <p className="text-sm text-slate-700">
              <strong>Due date:</strong> {selectedInvoice.dueDate}
            </p>
            <Button
              fullWidth
              variant="outline"
              onClick={() => setSelectedInvoice(null)}
            >
              Close invoice
            </Button>
          </div>
        )}
      </Modal>

      <Modal
        open={showPaymentInfo}
        onClose={() => setShowPaymentInfo(false)}
        title="University payment options"
        description="Payment methods will be provided by the institution."
      >
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="font-bold text-slate-800">M-Pesa</p>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              M-Pesa STK Push and transaction verification will be connected
              through the backend payment integration.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="font-bold text-slate-800">Bank payment</p>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Official bank account details and payment reference instructions
              must be configured by university finance administrators.
            </p>
          </div>
          <p className="text-xs leading-5 text-amber-700">
            No payment is initiated by this demo screen. Do not send money
            using unverified payment instructions.
          </p>
          <Button fullWidth variant="outline" onClick={() => setShowPaymentInfo(false)}>
            Close
          </Button>
        </div>
      </Modal>

      <p className="text-center text-xs text-slate-400">
        Sample financial data only. No live payment processing is enabled in
        this frontend batch.
      </p>
    </div>
  );
}
