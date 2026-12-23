import type { IncidentStatus } from "../security.types";

const styles: Record<IncidentStatus, string> = {
  reported: "bg-blue-50 text-blue-700",
  assigned: "bg-violet-50 text-violet-700",
  investigating: "bg-amber-50 text-amber-700",
  resolved: "bg-emerald-50 text-emerald-700",
  closed: "bg-slate-100 text-slate-600",
};

export default function IncidentStatusBadge({
  status,
}: {
  status: IncidentStatus;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}
