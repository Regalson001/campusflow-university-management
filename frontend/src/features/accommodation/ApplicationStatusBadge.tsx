import type { ApplicationStatus } from "../accommodation.types";

const styles: Record<ApplicationStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  waitlisted: "bg-blue-50 text-blue-700",
};

export default function ApplicationStatusBadge({
  status,
}: {
  status: ApplicationStatus;
}) {
  const label = {
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
    waitlisted: "Waitlisted",
  }[status];

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {label}
    </span>
  );
}
