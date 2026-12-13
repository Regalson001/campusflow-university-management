import type {
  Invoice,
  Payment,
  StudentFeeAccount,
} from "./finance.types";

export function formatCurrency(
  amount: number,
  currency = "KES",
): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatFinanceDate(date: string): string {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-KE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function calculateOutstandingBalance(
  account: StudentFeeAccount,
): number {
  return Math.max(
    0,
    account.totalFees -
      account.totalPaid -
      account.scholarshipAmount,
  );
}

export function calculateInvoiceBalance(
  invoice: Invoice,
): number {
  return Math.max(0, invoice.totalAmount - invoice.amountPaid);
}

export function calculatePaymentTotal(
  payments: Payment[],
): number {
  return payments
    .filter((payment) => payment.status === "paid")
    .reduce((total, payment) => total + payment.amount, 0);
}

export function calculateCollectionRate(
  collected: number,
  expected: number,
): number {
  if (expected <= 0) return 0;

  return Math.min(100, Math.round((collected / expected) * 100));
}

export function getPaymentStatusLabel(status: string): string {
  return status.replaceAll("_", " ");
}

export function getInvoiceStatus(
  invoice: Invoice,
): Invoice["status"] {
  if (invoice.amountPaid >= invoice.totalAmount) return "paid";
  if (invoice.amountPaid > 0) return "partially_paid";

  return invoice.status;
}

export function filterPayments(
  payments: Payment[],
  query: string,
  status: string,
): Payment[] {
  const normalized = query.trim().toLowerCase();

  return payments.filter((payment) => {
    const matchesQuery =
      !normalized ||
      payment.reference.toLowerCase().includes(normalized) ||
      payment.description.toLowerCase().includes(normalized) ||
      payment.method.toLowerCase().includes(normalized);

    const matchesStatus =
      status === "all" || payment.status === status;

    return matchesQuery && matchesStatus;
  });
}
