import type { IncidentSeverity } from "../security.types";

const styles: Record<IncidentSeverity, string> = {
  low: "bg-slate-100 text-slate-700",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-orange-100 text-orange-800",
  critical: "bg-red-100 text-red-800",
};

export default function IncidentSeverityBadge({
  severity,
}: {
  severity: IncidentSeverity;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${styles[severity]}`}>
      {severity}
    </span>
  );
}
