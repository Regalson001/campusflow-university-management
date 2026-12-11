import type { ChartDataPoint } from "@/features/dashboard/dashboard.types";

interface Props {
  title: string;
  data: ChartDataPoint[];
  suffix?: string;
}

export default function LineChart({
  title,
  data,
  suffix = "",
}: Props) {
  const width = 600;
  const height = 210;
  const padding = 24;

  const values = data.map((point) => point.value);
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const spread = Math.max(max - min, 1);

  const points = data.map((point, index) => {
    const x =
      padding +
      (index / Math.max(data.length - 1, 1)) *
        (width - padding * 2);

    const y =
      height -
      padding -
      ((point.value - min) / spread) *
        (height - padding * 2);

    return `${x},${y}`;
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-bold text-slate-900">{title}</h3>

      <div className="mt-5 overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full"
          role="img"
          aria-label={`${title} chart`}
        >
          {[0, 1, 2, 3].map((line) => {
            const y = padding + line * ((height - padding * 2) / 3);

            return (
              <line
                key={line}
                x1={padding}
                x2={width - padding}
                y1={y}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="5 5"
              />
            );
          })}

          <polyline
            points={points.join(" ")}
            fill="none"
            stroke="#2563eb"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((point, index) => {
            const [cx, cy] = point.split(",");

            return (
              <circle
                key={data[index].label}
                cx={cx}
                cy={cy}
                r="5"
                fill="#2563eb"
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
        </svg>
      </div>

      <div className="mt-2 flex justify-between gap-2">
        {data.map((point) => (
          <span
            key={point.label}
            className="text-xs text-slate-500"
          >
            {point.label}
          </span>
        ))}
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Values shown in the chart: {suffix || "units"}.
      </p>
    </div>
  );
}
