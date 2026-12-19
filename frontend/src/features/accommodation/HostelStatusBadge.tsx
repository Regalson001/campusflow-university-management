import type { HostelStatus } from "../accommodation.types";

const styles: Record<HostelStatus, string> = {
  available: "bg-emerald-50 text-emerald-700",
  full: "bg-amber-50 text-amber-700",
  maintenance: "bg-rose-50 text-rose-700",
};

export default function HostelStatusBadge({
  status,
}: {
  status: HostelStatus;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
