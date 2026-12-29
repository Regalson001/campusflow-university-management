import type { PayrollStatus } from "../hr.types";

const styles: Record<PayrollStatus, string> = {
  draft: "bg-slate-100 text-slate-700",
  processing: "bg-blue-100 text-blue-800",
  paid: "bg-emerald-100 text-emerald-800",
  failed: "bg-rose-100 text-rose-800",
};

export default function PayrollStatusBadge({
  status,
}: {
  status: PayrollStatus;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}
