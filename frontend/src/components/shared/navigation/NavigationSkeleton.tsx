interface NavigationSkeletonProps {
  items?: number;
}

export default function NavigationSkeleton({
  items = 8,
}: NavigationSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading navigation"
      className="space-y-6 animate-pulse"
    >
      <div className="flex items-center gap-3 px-4 py-5">
        <div className="h-10 w-10 rounded-xl bg-slate-700" />
        <div className="space-y-2">
          <div className="h-3 w-28 rounded bg-slate-700" />
          <div className="h-2 w-20 rounded bg-slate-700" />
        </div>
      </div>

      <div className="space-y-3 px-4">
        {Array.from({ length: items }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-3"
          >
            <div className="h-5 w-5 rounded bg-slate-700" />
            <div
              className="h-3 rounded bg-slate-700"
              style={{
                width: `${100 + (index % 3) * 30}px`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
