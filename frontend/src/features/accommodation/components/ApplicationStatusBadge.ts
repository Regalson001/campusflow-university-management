import type { ApplicationStatus } from "../accommodation.types";

const styles: Record<ApplicationStatus, string> = {
  pending: "bg-slate-100 text-slate-700",
  under_review: "bg-blue-50 text-blue-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  waitlisted: "bg-amber-50 text-amber-700",
};

export default function ApplicationStatusBadge({
  status,
}: {
  status: ApplicationStatus;
}) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {status.replace("_", " ")}
    </span>
  );
}
