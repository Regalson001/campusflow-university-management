import type { StaffStatus } from "../hr.types";

const styles: Record<StaffStatus, string> = {
  active: "bg-emerald-100 text-emerald-800",
  on_leave: "bg-amber-100 text-amber-800",
  suspended: "bg-rose-100 text-rose-800",
  inactive: "bg-slate-100 text-slate-700",
};

export default function StaffStatusBadge({
  status,
}: {
  status: StaffStatus;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}>
      {status.replace("_", " ")}
    </span>
  );
}
