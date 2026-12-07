
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

interface DataTablePaginationProps {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  canPreviousPage: boolean;
  canNextPage: boolean;
  pageSizeOptions?: number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  onFirst: () => void;
  onLast: () => void;
}

export default function DataTablePagination({
  page,
  pageSize,
  totalItems,
  totalPages,
  startIndex,
  endIndex,
  canPreviousPage,
  canNextPage,
  pageSizeOptions = [10, 25, 50, 100],
  onPageChange,
  onPageSizeChange,
  onPrevious,
  onNext,
  onFirst,
  onLast,
}: DataTablePaginationProps) {
  const pages = Array.from(
    { length: Math.min(totalPages, 5) },
    (_, index) => {
      const start = Math.max(
        1,
        Math.min(page - 2, totalPages - 4),
      );
      return start + index;
    },
  );

  const buttonClass =
    "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-slate-500";

  return (
    <div className="flex flex-col gap-4 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span>
          Showing{" "}
          <strong className="font-bold text-slate-800">
            {startIndex.toLocaleString("en-KE")}–{endIndex.toLocaleString("en-KE")}
          </strong>{" "}
          of{" "}
          <strong className="font-bold text-slate-800">
            {totalItems.toLocaleString("en-KE")}
          </strong>
        </span>

        <label className="flex items-center gap-2">
          Rows:
          <select
            value={pageSize}
            onChange={(event) =>
              onPageSizeChange(Number(event.target.value))
            }
            className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-400"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          className={buttonClass}
          onClick={onFirst}
          disabled={!canPreviousPage}
          aria-label="First page"
        >
          <ChevronsLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          className={buttonClass}
          onClick={onPrevious}
          disabled={!canPreviousPage}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            aria-current={pageNumber === page ? "page" : undefined}
            className={`h-8 min-w-8 rounded-lg px-2 text-xs font-bold transition ${
              pageNumber === page
                ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200"
                : "border border-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            }`}
          >
            {pageNumber}
          </button>
        ))}

        <button
          type="button"
          className={buttonClass}
          onClick={onNext}
          disabled={!canNextPage}
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          className={buttonClass}
          onClick={onLast}
          disabled={!canNextPage}
          aria-label="Last page"
        >
          <ChevronsRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
