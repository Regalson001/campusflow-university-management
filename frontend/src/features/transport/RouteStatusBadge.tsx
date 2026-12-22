import type { RouteStatus } from "../transport.types";

const styles: Record<RouteStatus, string> = {
  active: "bg-emerald-50 text-emerald-700",
  delayed: "bg-amber-50 text-amber-700",
  suspended: "bg-red-50 text-red-700",
};

export default function RouteStatusBadge({ status }: { status: RouteStatus }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}
