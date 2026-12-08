
interface ProgressBarProps {
  value: number;
  label?: string;
  showPercentage?: boolean;
  color?: "indigo" | "emerald" | "amber" | "rose";
  size?: "sm" | "md" | "lg";
}

export default function ProgressBar({
  value,
  label,
  showPercentage = true,
  color = "indigo",
  size = "md",
}: ProgressBarProps) {
  const safeValue = Math.min(100, Math.max(0, value));

  const colors = {
    indigo: "bg-indigo-600",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
  };

  const heights = {
    sm: "h-1",
    md: "h-2",
    lg: "h-3",
  };

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="mb-2 flex items-center justify-between gap-3">
          {label && (
            <span className="text-xs font-semibold text-slate-600">
              {label}
            </span>
          )}

          {showPercentage && (
            <span className="text-xs font-bold tabular-nums text-slate-700">
              {safeValue}%
            </span>
          )}
        </div>
      )}

      <div
        className={`overflow-hidden rounded-full bg-slate-100 ${heights[size]}`}
        role="progressbar"
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progress"}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${colors[color]}`}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
