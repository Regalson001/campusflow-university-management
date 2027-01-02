import { Microscope } from "lucide-react";

export default function ResearchEmptyState({
  title = "No research records found",
  description = "Records will appear here when they are available.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center dark:border-slate-700">
      <Microscope className="mx-auto text-slate-400" size={32} />
      <h3 className="mt-4 font-semibold text-slate-800 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}
