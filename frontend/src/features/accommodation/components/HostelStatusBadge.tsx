import type { HostelStatus } from "../accommodation.types";

const styles: Record<HostelStatus, string> = {
  open: "bg-emerald-50 text-emerald-700",
  maintenance: "bg-amber-50 text-amber-700",
  closed: "bg-rose-50 text-rose-700",
};

export default function HostelStatusBadge({ status }: { status: HostelStatus }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {status.replace("_", " ")}
    </span>
  );
}
