interface Props {
  occupied: number;
  capacity: number;
}

export default function RoomOccupancyBar({ occupied, capacity }: Props) {
  const percentage = capacity > 0 ? Math.min((occupied / capacity) * 100, 100) : 0;

  return (
    <div>
      <div className="mb-2 flex justify-between text-xs text-slate-500">
        <span>Occupancy</span>
        <span>{occupied} / {capacity}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
