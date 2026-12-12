interface Props {
  status: string;
}

const styles: Record<string, string> = {
  enrolled: "bg-emerald-50 text-emerald-700",
  available: "bg-blue-50 text-blue-700",
  completed: "bg-slate-100 text-slate-700",
  "in-progress": "bg-amber-50 text-amber-700",
  upcoming: "bg-blue-50 text-blue-700",
  submitted: "bg-violet-50 text-violet-700",
  graded: "bg-emerald-50 text-emerald-700",
  overdue: "bg-red-50 text-red-700",
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-red-50 text-red-700",
};

export default function AcademicStatusBadge({
  status,
}: Props) {
  const normalized = status.toLowerCase();

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        styles[normalized] ?? "bg-slate-100 text-slate-600"
      }`}
    >
      {status.replaceAll("-", " ")}
    </span>
  );
}
