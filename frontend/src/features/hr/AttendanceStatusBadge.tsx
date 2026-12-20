import type { AttendanceStatus } from "../hr.types";

const styles: Record<AttendanceStatus, string> = {
  present: "bg-emerald-50 text-emerald-700",
  late: "bg-amber-50 text-amber-700",
  absent: "bg-rose-50 text-rose-700",
  on_leave: "bg-blue-50 text-blue-700",
};

export default function AttendanceStatusBadge({ status }: { status: AttendanceStatus }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}>{status.replace("_", " ")}</span>;
}
