
import { useMemo, useState, type FormEvent } from "react";
import {
  Download,
  Plus,
  Search,
  Wallet,
  X,
  ReceiptText,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  initialAdminInvoices,
  type AdminInvoice,
  type InvoiceStatus,
} from "@/features/admin/finance.data";

const currency = (amount: number) =>
  new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);

function statusTone(status: InvoiceStatus): "green" | "amber" | "red" {
  if (status === "Paid") return "green";
  if (status === "Partially Paid") return "amber";
  return "red";
}

export default function AdminFinancePage() {
  const [invoices, setInvoices] = useState(initialAdminInvoices);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    studentName: "",
    admissionNo: "",
    programme: "",
    description: "Tuition fees",
    dueDate: "",
    amount: "",
  });

  const filteredInvoices = useMemo(() => {
    const term = search.toLowerCase().trim();

    return invoices.filter((invoice) => {
      const matchesSearch =
        !term ||
        invoice.studentName.toLowerCase().includes(term) ||
        invoice.admissionNo.toLowerCase().includes(term) ||
        invoice.invoiceNumber.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || invoice.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [invoices, search, statusFilter]);

  const totalBilled = invoices.reduce(
    (sum, invoice) => sum + invoice.amount,
    0,
  );

  const totalCollected = invoices.reduce(
    (sum, invoice) => sum + invoice.amountPaid,
    0,
  );

  const outstanding = totalBilled - totalCollected;

  function addInvoice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const amount = Number(form.amount);

    if (!Number.isFinite(amount) || amount <= 0) return;

    const newInvoice: AdminInvoice = {
      id: `INV-${Date.now()}`,
      invoiceNumber: `CF-INV-${new Date().getFullYear()}-${String(
        invoices.length + 1,
      ).padStart(3, "0")}`,
      studentName: form.studentName.trim(),
      admissionNo: form.admissionNo.trim(),
      programme: form.programme.trim(),
      description: form.description.trim(),
      issueDate: new Date().toISOString().slice(0, 10),
      dueDate: form.dueDate,
      amount,
      amountPaid: 0,
      status: "Unpaid",
    };

    setInvoices((current) => [newInvoice, ...current]);

    setForm({
      studentName: "",
      admissionNo: "",
      programme: "",
      description: "Tuition fees",
      dueDate: "",
      amount: "",
    });

    setShowForm(false);
  }

  function recordPayment(id: string, payment: number) {
    if (!Number.isFinite(payment) || payment <= 0) return;

    setInvoices((current) =>
      current.map((invoice) => {
        if (invoice.id !== id) return invoice;

        const amountPaid = Math.min(
          invoice.amount,
          invoice.amountPaid + payment,
        );

        return {
          ...invoice,
          amountPaid,
          status:
            amountPaid >= invoice.amount
              ? "Paid"
              : "Partially Paid",
        };
      }),
    );
  }

  function exportInvoices() {
    const rows = [
      [
        "Invoice Number",
        "Student",
        "Admission Number",
        "Programme",
        "Description",
        "Amount",
        "Paid",
        "Balance",
        "Status",
      ],
      ...filteredInvoices.map((invoice) => [
        invoice.invoiceNumber,
        invoice.studentName,
        invoice.admissionNo,
        invoice.programme,
        invoice.description,
        String(invoice.amount),
        String(invoice.amountPaid),
        String(invoice.amount - invoice.amountPaid),
        invoice.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${value.replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "campusflow-finance-report.csv";
    anchor.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            FINANCIAL OPERATIONS
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Finance Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Monitor invoices, student fee payments and outstanding balances.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportInvoices}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Download size={17} />
            Export report
          </button>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={17} />
            Create invoice
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card padding="md">
          <p className="text-sm text-slate-500">Total billed</p>
          <p className="mt-2 text-xl font-bold text-slate-900">
            {currency(totalBilled)}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Collected</p>
          <p className="mt-2 text-xl font-bold text-emerald-600">
            {currency(totalCollected)}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Outstanding</p>
          <p className="mt-2 text-xl font-bold text-amber-600">
            {currency(outstanding)}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-sm text-slate-500">Invoices</p>
          <p className="mt-2 text-xl font-bold text-blue-600">
            {invoices.length}
          </p>
        </Card>
      </section>

      <Card padding="lg">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search student, admission number or invoice..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
          >
            <option value="All">All payment statuses</option>
            <option value="Paid">Paid</option>
            <option value="Partially Paid">Partially Paid</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-3 py-4 font-semibold">Invoice / Student</th>
                <th className="px-3 py-4 font-semibold">Due date</th>
                <th className="px-3 py-4 font-semibold">Amount</th>
                <th className="px-3 py-4 font-semibold">Paid</th>
                <th className="px-3 py-4 font-semibold">Balance</th>
                <th className="px-3 py-4 font-semibold">Status</th>
                <th className="px-3 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredInvoices.map((invoice) => {
                const balance = invoice.amount - invoice.amountPaid;

                return (
                  <tr
                    key={invoice.id}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="px-3 py-4">
                      <p className="font-semibold text-slate-800">
                        {invoice.studentName}
                      </p>
                      <p className="mt-1 text-xs text-blue-600">
                        {invoice.invoiceNumber}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {invoice.admissionNo}
                      </p>
                    </td>
                    <td className="px-3 py-4 text-slate-600">
                      {invoice.dueDate}
                    </td>
                    <td className="px-3 py-4 font-semibold text-slate-800">
                      {currency(invoice.amount)}
                    </td>
                    <td className="px-3 py-4 text-emerald-700">
                      {currency(invoice.amountPaid)}
                    </td>
                    <td className="px-3 py-4 font-semibold text-amber-700">
                      {currency(balance)}
                    </td>
                    <td className="px-3 py-4">
                      <Badge tone={statusTone(invoice.status)}>
                        {invoice.status}
                      </Badge>
                    </td>
                    <td className="px-3 py-4">
                      {balance > 0 ? (
                        <button
                          type="button"
                          onClick={() => {
                            const raw = window.prompt(
                              `Enter payment amount in KES. Balance: ${balance}`,
                            );

                            if (raw === null || raw.trim() === "") return;

                            const payment = Number(raw);

                            if (
                              Number.isFinite(payment) &&
                              payment > 0
                            ) {
                              recordPayment(invoice.id, payment);
                            }
                          }}
                          className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          Record payment
                        </button>
                      ) : (
                        <span className="text-xs text-emerald-600">
                          Settled
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredInvoices.length === 0 && (
            <div className="py-12 text-center">
              <ReceiptText className="mx-auto text-slate-300" size={32} />
              <p className="mt-3 font-semibold text-slate-700">
                No invoices found
              </p>
            </div>
          )}
        </div>
      </Card>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <strong>Financial demo:</strong> These records and KES values are
        illustrative. Recording a payment here only updates local demo state.
        It does not confirm receipt of real money or communicate with a payment
        provider.
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Create student invoice
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Add an invoice to the local demo ledger.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addInvoice} className="mt-6 space-y-4">
              {[
                ["studentName", "Student name", "Full name"],
                ["admissionNo", "Admission number", "CF/2026/001"],
                ["programme", "Programme", "BSc Computer Science"],
                ["description", "Invoice description", "Tuition fees"],
              ].map(([key, label, placeholder]) => (
                <div key={key}>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    {label}
                  </label>
                  <input
                    required
                    value={form[key as keyof typeof form]}
                    onChange={(event) =>
                      setForm({ ...form, [key]: event.target.value })
                    }
                    placeholder={placeholder}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              ))}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Invoice amount (KES)
                </label>
                <input
                  required
                  min="1"
                  type="number"
                  value={form.amount}
                  onChange={(event) =>
                    setForm({ ...form, amount: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Due date
                </label>
                <input
                  required
                  type="date"
                  value={form.dueDate}
                  onChange={(event) =>
                    setForm({ ...form, dueDate: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Wallet size={16} />
                  Create invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
