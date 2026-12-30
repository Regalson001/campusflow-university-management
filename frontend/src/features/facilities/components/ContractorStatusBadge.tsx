import { CONTRACTOR_STATUS_LABELS } from "../facilities.constants";
import type { ContractorStatus } from "../facilities.types";

const styles: Record<ContractorStatus, string> = {
  active: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  suspended: "bg-rose-50 text-rose-700",
  inactive: "bg-slate-100 text-slate-600",
};

export default function ContractorStatusBadge({
  status,
}: {
  status: ContractorStatus;
}) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>
      {CONTRACTOR_STATUS_LABELS[status]}
    </span>
  );
}
