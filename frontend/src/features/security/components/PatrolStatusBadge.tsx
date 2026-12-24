import type { PatrolStatus } from "../security.types";

const styles: Record<PatrolStatus, string> = {
  scheduled: "bg-blue-50 text-blue-700",
  in_progress: "bg-amber-50 text-amber-700",
  completed: "bg-emerald-50 text-emerald-700",
  missed: "bg-red-50 text-red-700",
};

export default function PatrolStatusBadge({
  status,
}: {
  status: PatrolStatus;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}>
      {status.replace("_", " ")}
    </span>
  );
}
