interface Segment {
  label: string;
  value: number;
  color: string;
}

interface Props {
  title: string;
  segments: Segment[];
}

export default function DonutChart({
  title,
  segments,
}: Props) {
  const total = segments.reduce(
    (sum, item) => sum + item.value,
    0,
  );

  let currentOffset = 0;

  const gradient = segments
    .map((segment) => {
      const start = currentOffset;
      const percentage = total
        ? (segment.value / total) * 100
        : 0;

      currentOffset += percentage;

      return `${segment.color} ${start}% ${currentOffset}%`;
    })
    .join(", ");

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-bold text-slate-900">{title}</h3>

      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
        <div
          className="relative h-40 w-40 shrink-0 rounded-full"
          style={{
            background: total
              ? `conic-gradient(${gradient})`
              : "#e2e8f0",
          }}
        >
          <div className="absolute inset-5 flex items-center justify-center rounded-full bg-white">
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900">
                {total.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500">Total</p>
            </div>
          </div>
        </div>

        <div className="w-full space-y-3">
          {segments.map((segment) => (
            <div
              key={segment.label}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <span className="flex items-center gap-2 text-slate-600">
                <span
                  className="h-3 w-3 rounded-sm"
                  style={{ backgroundColor: segment.color }}
                />
                {segment.label}
              </span>

              <span className="font-semibold text-slate-900">
                {segment.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
