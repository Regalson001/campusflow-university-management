import { getResearchStatusLabel } from "../research.utils";

const styles: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700",
  completed: "bg-blue-50 text-blue-700",
  pending: "bg-amber-50 text-amber-700",
  under_review: "bg-violet-50 text-violet-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  draft: "bg-slate-100 text-slate-600",
  on_hold: "bg-orange-50 text-orange-700",
  submitted: "bg-cyan-50 text-cyan-700",
};

export default function ResearchStatusBadge({
  status,
}: {
  status: string;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] ?? "bg-slate-100 text-slate-600"
      }`}
    >
      {getResearchStatusLabel(status)}
    </span>
  );
}
