import type { EmploymentStatus } from "../hr.types";

const styles: Record<EmploymentStatus, string> = {
  active: "bg-emerald-50 text-emerald-700",
  on_leave: "bg-amber-50 text-amber-700",
  probation: "bg-blue-50 text-blue-700",
  inactive: "bg-slate-100 text-slate-600",
};

const labels: Record<EmploymentStatus, string> = {
  active: "Active",
  on_leave: "On leave",
  probation: "Probation",
  inactive: "Inactive",
};

export default function EmploymentStatusBadge({
  status,
}: {
  status: EmploymentStatus;
}) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>{labels[status]}</span>;
}
