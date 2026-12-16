import type { ApplicationStatus } from "../student-lifecycle.types";

const styles: Record<ApplicationStatus, string> = {
  submitted: "bg-sky-50 text-sky-700",
  under_review: "bg-amber-50 text-amber-700",
  documents_required: "bg-orange-50 text-orange-700",
  accepted: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  waitlisted: "bg-violet-50 text-violet-700",
};

const labels: Record<ApplicationStatus, string> = {
  submitted: "Submitted",
  under_review: "Under review",
  documents_required: "Documents required",
  accepted: "Accepted",
  rejected: "Rejected",
  waitlisted: "Waitlisted",
};

export default function ApplicationStatusBadge({
  status,
}: {
  status: ApplicationStatus;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
