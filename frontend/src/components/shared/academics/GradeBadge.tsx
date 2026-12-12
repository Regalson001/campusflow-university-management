interface Props {
  grade: string;
  points?: number;
}

export default function GradeBadge({
  grade,
  points,
}: Props) {
  const isPass = grade !== "F";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-bold ${
        isPass
          ? "bg-emerald-50 text-emerald-700"
          : "bg-red-50 text-red-700"
      }`}
    >
      {grade}
      {points !== undefined && (
        <span className="text-xs font-medium opacity-75">
          ({points.toFixed(1)})
        </span>
      )}
    </span>
  );
}
