import type { AttendanceStatus } from "../attendance.types";
import {
  ATTENDANCE_STATUS_LABELS,
  ATTENDANCE_STATUS_STYLES,
} from "../attendance.constants";

interface Props {
  status: AttendanceStatus;
}

export default function AttendanceStatusBadge({ status }: Props) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${ATTENDANCE_STATUS_STYLES[status]}`}
    >
      {ATTENDANCE_STATUS_LABELS[status]}
    </span>
  );
}
