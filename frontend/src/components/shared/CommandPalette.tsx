
import { useEffect, useRef } from "react";
import {
  Command,
  Search,
  X,
  CornerDownLeft,
} from "lucide-react";
import { useGlobalSearch } from "@/features/shared/search/useGlobalSearch";
import SearchResultItem from "./SearchResultItem";

export default function CommandPalette() {
  const search = useGlobalSearch(15);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleGlobalShortcut(event: KeyboardEvent) {
      const isShortcut =
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k";

      if (isShortcut) {
        event.preventDefault();
        search.open();
      }

      if (event.key === "Escape") {
        search.close();
      }
    }

    window.addEventListener("keydown", handleGlobalShortcut);

    return () => {
      window.removeEventListener("keydown", handleGlobalShortcut);
    };
  }, [search.open, search.close]);

  useEffect(() => {
    if (search.isOpen) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [search.isOpen]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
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
  }

  if (!search.isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/50 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          search.close();
          search.clear();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="CampusFlow command palette"
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-slate-100 px-5">
          <Command className="h-5 w-5 shrink-0 text-indigo-600" />

          <input
            ref={inputRef}
            value={search.query}
            onChange={(event) => search.search(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What would you like to find?"
            aria-label="Search university commands"
            className="h-16 min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400"
          />

          <button
            type="button"
            onClick={() => {
              search.close();
              search.clear();
            }}
            aria-label="Close command palette"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-3">
          {!search.query.trim() ? (
            <div className="px-4 py-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50">
                <Search className="h-7 w-7 text-indigo-600" />
              </div>

              <h3 className="mt-4 font-bold text-slate-800">
                Search CampusFlow
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Find portal pages, academic modules and university tools.
              </p>
            </div>
          ) : search.results.length > 0 ? (
            <div className="space-y-1">
              <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Suggested destinations
              </p>

              {search.results.map((result, index) => (
                <SearchResultItem
                  key={result.id}
                  result={result}
                  active={index === search.selectedIndex}
                  onClick={() => search.selectResult(index)}
                />
              ))}
            </div>
          ) : (
            <div className="px-4 py-12 text-center">
              <p className="font-bold text-slate-800">
                No matching destinations
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try a different keyword.
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-3">
          <div className="flex items-center gap-3 text-[10px] font-medium text-slate-400">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-1">
                ↑
              </kbd>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-1">
                ↓
              </kbd>
              Navigate
            </span>

            <span className="flex items-center gap-1">
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-1">
                Esc
              </kbd>
              Close
            </span>
          </div>

          <span className="flex items-center gap-1 text-[10px] font-medium text-slate-400">
            <CornerDownLeft className="h-3 w-3" />
            Select destination
          </span>
        </div>
      </section>
    </div>
  );
}
