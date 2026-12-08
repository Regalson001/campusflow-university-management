
import Skeleton from "./Skeleton";

export default function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-10 w-10" rounded="lg" />
      </div>

      <Skeleton className="mt-6 h-8 w-32" />
      <Skeleton className="mt-3 h-3 w-40" />

      <div className="mt-6 flex items-center justify-between">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-6 w-16" rounded="full" />
      </div>
    </div>
  );
}
