import type { StudentStatus } from "../student-lifecycle.types";

const styles: Record<StudentStatus, string> = {
  active: "bg-emerald-50 text-emerald-700",
  deferred: "bg-amber-50 text-amber-700",
  suspended: "bg-rose-50 text-rose-700",
  graduated: "bg-indigo-50 text-indigo-700",
  withdrawn: "bg-slate-100 text-slate-600",
};

export default function StudentStatusBadge({
  status,
}: {
  status: StudentStatus;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
