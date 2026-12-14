import type {
  InvoiceStatus,
  PaymentStatus,
} from "../finance.types";

type Status = PaymentStatus | InvoiceStatus | "active" | "rejected" | "completed";

interface Props {
  status: Status;
}

const styles: Record<Status, string> = {
  paid: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  failed: "bg-red-50 text-red-700",
  refunded: "bg-slate-100 text-slate-600",
  overdue: "bg-rose-50 text-rose-700",
  partially_paid: "bg-blue-50 text-blue-700",
  unpaid: "bg-slate-100 text-slate-600",
  active: "bg-emerald-50 text-emerald-700",
  rejected: "bg-red-50 text-red-700",
  completed: "bg-purple-50 text-purple-700",
};

export default function FinanceStatusBadge({ status }: Props) {
  const label = status.replaceAll("_", " ");

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}
    >
      {label}
    </span>
  );
}
