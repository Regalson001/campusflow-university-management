
import { Inbox, Search } from "lucide-react";

interface DataTableEmptyStateProps {
  title?: string;
  description?: string;
  searching?: boolean;
}

export default function DataTableEmptyState({
  title,
  description,
  searching = false,
}: DataTableEmptyStateProps) {
  const Icon = searching ? Search : Inbox;

  return (
    <div className="flex min-h-64 flex-col items-center justify-center px-6 py-12 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
        <Icon className="h-8 w-8 text-slate-400" />
      </div>

      <h3 className="mt-5 text-base font-bold text-slate-800">
        {title ?? (searching ? "No matching records" : "No records yet")}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        {description ??
          (searching
            ? "Try a different search term or clear your search."
            : "Records will appear here when they become available.")}
      </p>
    </div>
  );
}
