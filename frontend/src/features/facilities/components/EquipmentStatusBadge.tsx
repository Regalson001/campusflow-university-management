import { EQUIPMENT_STATUS_LABELS } from "../facilities.constants";
import type { EquipmentStatus } from "../facilities.types";

const styles: Record<EquipmentStatus, string> = {
  operational: "bg-emerald-50 text-emerald-700",
  under_repair: "bg-amber-50 text-amber-700",
  retired: "bg-slate-100 text-slate-600",
  out_of_service: "bg-rose-50 text-rose-700",
};

export default function EquipmentStatusBadge({
  status,
}: {
  status: EquipmentStatus;
}) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>
      {EQUIPMENT_STATUS_LABELS[status]}
    </span>
  );
}
