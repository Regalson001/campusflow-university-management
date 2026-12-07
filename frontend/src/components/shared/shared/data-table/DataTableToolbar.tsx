
import { Search, X, SlidersHorizontal } from "lucide-react";
import type { ReactNode } from "react";

interface DataTableToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  totalItems: number;
  placeholder?: string;
  searchable?: boolean;
  actions?: ReactNode;
}

export default function DataTableToolbar({
  search,
  onSearchChange,
  totalItems,
  placeholder = "Search records...",
  searchable = true,
  actions,
}: DataTableToolbarProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        {searchable && (
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={placeholder}
              aria-label="Search table records"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-10 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            />

            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear table search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>
            {totalItems.toLocaleString("en-KE")}{" "}
            {totalItems === 1 ? "record" : "records"}
          </span>
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}
