
interface DataTableSkeletonProps {
  rows?: number;
  columns?: number;
}

export default function DataTableSkeleton({
  rows = 6,
  columns = 5,
}: DataTableSkeletonProps) {
  return (
    <div
      className="w-full animate-pulse space-y-4 p-4"
      aria-label="Loading table records"
      role="status"
    >
      <span className="sr-only">Loading records...</span>

      <div className="flex items-center justify-between gap-4">
        <div className="h-4 w-32 rounded bg-slate-200" />
        <div className="h-9 w-28 rounded-lg bg-slate-200" />
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="flex gap-4 border-b border-slate-200 bg-slate-50 p-4">
          {Array.from({ length: columns }).map((_, index) => (
            <div
              key={index}
              className="h-3 flex-1 rounded bg-slate-200"
            />
          ))}
        </div>

        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="flex gap-4 border-b border-slate-100 p-4 last:border-0"
          >
            {Array.from({ length: columns }).map((_, columnIndex) => (
              <div
                key={columnIndex}
                className={`h-4 flex-1 rounded bg-slate-100 ${
                  columnIndex === 0 ? "max-w-40" : ""
                }`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
