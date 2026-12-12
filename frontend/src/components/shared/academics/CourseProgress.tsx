interface Props {
  progress: number;
}

export default function CourseProgress({
  progress,
}: Props) {
  const value = Math.max(0, Math.min(100, progress));

  return (
    <div>
      <div className="mb-2 flex justify-between text-xs">
        <span className="font-medium text-slate-600">
          Course progress
        </span>
        <span className="font-bold text-slate-900">
          {value}%
        </span>
      </div>

      <div
        className="h-2 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
