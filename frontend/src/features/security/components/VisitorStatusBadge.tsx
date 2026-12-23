import type { VisitorStatus } from "../security.types";

const styles: Record<VisitorStatus, string> = {
  expected: "bg-blue-50 text-blue-700",
  checked_in: "bg-emerald-50 text-emerald-700",
  checked_out: "bg-slate-100 text-slate-600",
  denied: "bg-red-50 text-red-700",
};

export default function VisitorStatusBadge({
  status,
}: {
  status: VisitorStatus;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}>
      {status.replace("_", " ")}
    </span>
  );
}
