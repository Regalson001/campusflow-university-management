import { useMemo, useState } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import type {
  NavigationConfig,
  NavigationItem,
} from "@/features/shared/navigation";

import { flattenNavigation } from "@/features/shared/navigation";

interface NavigationSearchProps {
  config: NavigationConfig;
}

export default function NavigationSearch({
  config,
}: NavigationSearchProps) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const results = useMemo(() => {
    if (!query.trim()) return [];

    const normalized = query.toLowerCase();

    return flattenNavigation(config.groups)
      .filter((item) =>
        item.label.toLowerCase().includes(normalized),
      )
      .slice(0, 8);
  }, [config.groups, query]);

  function openResult(item: NavigationItem) {
    navigate(item.href);
    setQuery("");
  }

  return (
    <div className="relative w-full max-w-md">
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
        <Search size={18} className="shrink-0 text-slate-400" />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search navigation..."
          aria-label="Search navigation"
          className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="text-slate-400 hover:text-slate-700"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {query.trim() && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
          {results.length > 0 ? (
            results.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openResult(item)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-indigo-50"
                >
                  <Icon
                    size={18}
                    className="text-indigo-600"
                  />

                  <span className="flex-1 text-sm font-medium text-slate-700">
                    {item.label}
                  </span>

                  <ArrowRight
                    size={15}
                    className="text-slate-400"
                  />
                </button>
              );
            })
          ) : (
            <p className="px-3 py-4 text-center text-sm text-slate-500">
              No matching pages found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
