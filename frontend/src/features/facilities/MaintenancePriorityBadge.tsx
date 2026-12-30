import { PRIORITY_LABELS } from "../facilities.constants";
import type { MaintenancePriority } from "../facilities.types";

const styles: Record<MaintenancePriority, string> = {
  low: "bg-slate-100 text-slate-700",
  medium: "bg-blue-50 text-blue-700",
  high: "bg-amber-50 text-amber-700",
  critical: "bg-rose-50 text-rose-700",
};

export default function MaintenancePriorityBadge({
  priority,
}: {
  priority: MaintenancePriority;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[priority]}`}
    >
      {PRIORITY_LABELS[priority]}
    </span>
  );
}
