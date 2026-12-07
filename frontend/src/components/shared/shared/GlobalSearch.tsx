
import { useEffect, useRef } from "react";
import {
  Command,
  Search,
  X,
} from "lucide-react";
import { useGlobalSearch } from "@/features/shared/search/useGlobalSearch";
import SearchResultItem from "./SearchResultItem";

interface GlobalSearchProps {
  className?: string;
}

export default function GlobalSearch({
  className = "",
}: GlobalSearchProps) {
  const search = useGlobalSearch();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        search.close();
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [search.close]);

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      search.moveSelection("down");
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      search.moveSelection("up");
    }

    if (event.key === "Enter") {
      event.preventDefault();
      search.selectResult();
    }

    if (event.key === "Escape") {
      search.close();
      inputRef.current?.blur();
    }
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-xl ${className}`}
    >
      <div
        className={`flex items-center gap-3 rounded-xl border bg-white px-4 transition ${
          search.isOpen
            ? "border-indigo-400 shadow-sm ring-4 ring-indigo-500/10"
            : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <Search className="h-5 w-5 shrink-0 text-slate-400" />

        <input
          ref={inputRef}
          type="search"
          value={search.query}
          onFocus={search.open}
          onChange={(event) => search.search(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search pages, courses, students..."
          aria-label="Search CampusFlow"
          aria-expanded={search.isOpen}
          className="h-12 min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />

        {search.query ? (
          <button
            type="button"
            onClick={() => {
              search.clear();
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <span className="hidden items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-400 sm:flex">
            <Command className="h-3 w-3" />
            K
          </span>
        )}
      </div>

      {search.isOpen && search.query.trim() && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Search results
            </span>
            <span className="text-xs text-slate-400">
              {search.results.length} found
            </span>
          </div>

          <div className="max-h-96 overflow-y-auto p-2">
            {search.results.length > 0 ? (
              search.results.map((result, index) => (
                <SearchResultItem
                  key={result.id}
                  result={result}
                  active={index === search.selectedIndex}
                  onClick={() => search.selectResult(index)}
                />
              ))
            ) : (
              <div className="px-4 py-10 text-center">
                <Search className="mx-auto h-8 w-8 text-slate-300" />
                <p className="mt-3 text-sm font-bold text-slate-700">
                  No results found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Try another search term.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 bg-slate-50 px-4 py-2">
            <p className="text-[10px] text-slate-400">
              Use ↑ and ↓ to navigate · Enter to open · Esc to close
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
