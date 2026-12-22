import type { VehicleStatus } from "../transport.types";

const styles: Record<VehicleStatus, string> = {
  available: "bg-emerald-50 text-emerald-700",
  on_trip: "bg-blue-50 text-blue-700",
  maintenance: "bg-amber-50 text-amber-700",
  inactive: "bg-slate-100 text-slate-600",
};

export default function VehicleStatusBadge({ status }: { status: VehicleStatus }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {status.replace("_", " ")}
    </span>
  );
}
