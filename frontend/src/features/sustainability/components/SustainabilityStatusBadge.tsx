
import {
  RECORD_STATUS_LABELS,
  ENVIRONMENTAL_CONDITION_LABELS,
} from "../sustainability.constants";
import type {
  EnvironmentalCondition,
  RecordStatus,
} from "../sustainability.types";

type Status =
  | RecordStatus
  | EnvironmentalCondition
  | "passed"
  | "failed"
  | "pending";

const styles: Record<Status, string> = {
  planned: "bg-blue-50 text-blue-700",
  active: "bg-emerald-50 text-emerald-700",
  completed: "bg-green-50 text-green-700",
  overdue: "bg-red-50 text-red-700",
  under_review: "bg-amber-50 text-amber-700",
  cancelled: "bg-slate-100 text-slate-600",
  good: "bg-emerald-50 text-emerald-700",
  moderate: "bg-amber-50 text-amber-700",
  poor: "bg-orange-50 text-orange-700",
  critical: "bg-red-50 text-red-700",
  passed: "bg-emerald-50 text-emerald-700",
  failed: "bg-red-50 text-red-700",
  pending: "bg-amber-50 text-amber-700",
};

export default function SustainabilityStatusBadge({
  status,
}: {
  status: Status;
}) {
  const label =
    RECORD_STATUS_LABELS[status as RecordStatus] ??
    ENVIRONMENTAL_CONDITION_LABELS[status as EnvironmentalCondition] ??
    status.replaceAll("_", " ");

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${styles[status]}`}
    >
      {label}
    </span>
  );
}
