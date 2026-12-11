import type { ChartDataPoint } from "@/features/dashboard/dashboard.types";

interface Props {
  title: string;
  data: ChartDataPoint[];
  suffix?: string;
  color?: string;
}

export default function BarChart({
  title,
  data,
  suffix = "",
  color = "bg-blue-600",
}: Props) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-bold text-slate-900">{title}</h3>

      <div className="mt-6 flex h-56 items-end gap-3 overflow-x-auto pb-2">
        {data.map((item) => {
          const height = Math.max((item.value / max) * 100, 3);

          return (
            <div
              key={item.label}
              className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2"
            >
              <span className="text-xs font-semibold text-slate-600">
                {item.value}{suffix}
              </span>

              <div className="flex h-40 w-full items-end">
                <div
                  className={`w-full rounded-t-md ${color} transition-all duration-500`}
                  style={{ height: `${height}%` }}
                  title={`${item.label}: ${item.value}${suffix}`}
                />
              </div>

              <span className="text-xs text-slate-500">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
