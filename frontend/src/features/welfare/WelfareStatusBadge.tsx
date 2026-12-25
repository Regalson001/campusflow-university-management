interface WelfareStatusBadgeProps {
  status: string;
}

const styles: Record<string, string> = {
  submitted: "bg-blue-50 text-blue-700",
  requested: "bg-blue-50 text-blue-700",
  under_review: "bg-amber-50 text-amber-700",
  in_progress: "bg-indigo-50 text-indigo-700",
  confirmed: "bg-emerald-50 text-emerald-700",
  approved: "bg-emerald-50 text-emerald-700",
  resolved: "bg-emerald-50 text-emerald-700",
  completed: "bg-emerald-50 text-emerald-700",
  disbursed: "bg-emerald-50 text-emerald-700",
  ongoing: "bg-emerald-50 text-emerald-700",
  upcoming: "bg-blue-50 text-blue-700",
  rejected: "bg-rose-50 text-rose-700",
  cancelled: "bg-rose-50 text-rose-700",
  closed: "bg-slate-100 text-slate-600",
  low: "bg-slate-100 text-slate-600",
  normal: "bg-blue-50 text-blue-700",
  high: "bg-amber-50 text-amber-700",
  urgent: "bg-rose-50 text-rose-700",
};

export default function WelfareStatusBadge({
  status,
}: WelfareStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
        styles[status] ?? "bg-slate-100 text-slate-600"
      }`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}
