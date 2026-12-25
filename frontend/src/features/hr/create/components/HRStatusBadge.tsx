interface HRStatusBadgeProps {
  status: string;
}

const styles: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700",
  approved: "bg-emerald-50 text-emerald-700",
  completed: "bg-emerald-50 text-emerald-700",
  present: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  probation: "bg-blue-50 text-blue-700",
  processing: "bg-blue-50 text-blue-700",
  late: "bg-amber-50 text-amber-700",
  on_leave: "bg-violet-50 text-violet-700",
  rejected: "bg-rose-50 text-rose-700",
  absent: "bg-rose-50 text-rose-700",
  inactive: "bg-slate-100 text-slate-600",
  draft: "bg-slate-100 text-slate-600",
  on_hold: "bg-rose-50 text-rose-700",
  scheduled: "bg-blue-50 text-blue-700",
  overdue: "bg-rose-50 text-rose-700",
  in_progress: "bg-blue-50 text-blue-700",
  not_started: "bg-slate-100 text-slate-600",
  permanent: "bg-indigo-50 text-indigo-700",
  contract: "bg-cyan-50 text-cyan-700",
  part_time: "bg-violet-50 text-violet-700",
  intern: "bg-amber-50 text-amber-700",
};

export default function HRStatusBadge({ status }: HRStatusBadgeProps) {
  const label = status.replaceAll("_", " ");

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
        styles[status] ?? "bg-slate-100 text-slate-600"
      }`}
    >
      {label}
    </span>
  );
}
