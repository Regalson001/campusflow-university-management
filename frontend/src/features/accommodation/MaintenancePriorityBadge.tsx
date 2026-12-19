import type { MaintenancePriority } from "../accommodation.types";

const styles: Record<MaintenancePriority, string> = {
  low: "bg-slate-100 text-slate-700",
  medium: "bg-blue-50 text-blue-700",
  high: "bg-amber-50 text-amber-700",
  urgent: "bg-rose-50 text-rose-700",
};

export default function MaintenancePriorityBadge({
  priority,
}: {
  priority: MaintenancePriority;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[priority]}`}>
      {priority.toUpperCase()}
    </span>
  );
}
