interface Props {
  occupied: number;
  capacity: number;
  showLabel?: boolean;
}

export default function RoomOccupancyBar({
  occupied,
  capacity,
  showLabel = true,
}: Props) {
  const percentage = capacity > 0
    ? Math.min(100, Math.round((occupied / capacity) * 100))
    : 0;

  return (
    <div>
      {showLabel && (
        <div className="mb-2 flex justify-between text-xs text-slate-500">
          <span>{occupied} of {capacity} beds occupied</span>
          <span>{percentage}%</span>
        </div>
      )}
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${percentage >= 95 ? "bg-rose-500" : percentage >= 75 ? "bg-amber-500" : "bg-emerald-500"}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
