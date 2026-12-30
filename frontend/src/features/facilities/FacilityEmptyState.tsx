import { SearchX } from "lucide-react";

interface FacilityEmptyStateProps {
  title?: string;
  description?: string;
}

export default function FacilityEmptyState({
  title = "Nothing to display",
  description = "There are no records matching your current selection.",
}: FacilityEmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
        <SearchX size={23} />
      </div>
      <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}
