import type { DashboardMetric } from "@/features/dashboard/dashboard.types";
import MetricCard from "./MetricCard";

interface Props {
  metrics: DashboardMetric[];
}

export default function MetricGrid({ metrics }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <MetricCard key={metric.id} metric={metric} />
      ))}
    </div>
  );
}
