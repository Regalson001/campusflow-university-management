import {
  PROCUREMENT_STATUS_LABELS,
  PROCUREMENT_STATUS_STYLES,
} from "../procurement.constants";

interface Props {
  status: string;
}

export default function ProcurementStatusBadge({ status }: Props) {
  const label = PROCUREMENT_STATUS_LABELS[status] ?? status.replaceAll("_", " ");

  const style =
    PROCUREMENT_STATUS_STYLES[status] ?? "bg-slate-100 text-slate-600";

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${style}`}>
      {label}
    </span>
  );
}
