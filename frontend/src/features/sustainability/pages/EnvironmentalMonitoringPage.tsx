
import { demoEnvironmentalReadings } from "../sustainability.data";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";
import SustainabilityStatusBadge from "../components/SustainabilityStatusBadge";

export default function EnvironmentalMonitoringPage() {
  return (
    <div>
      <SustainabilityPageHeader
        title="Environmental Monitoring"
        description="Review sample air, noise and water monitoring records across campus."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {demoEnvironmentalReadings.map((reading) => (
          <article
            key={reading.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex justify-between gap-2">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {reading.parameter}
              </p>
              <SustainabilityStatusBadge status={reading.condition} />
            </div>
            <p className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">
              {reading.value}
              <span className="ml-1 text-sm font-medium text-slate-500">
                {reading.unit}
              </span>
            </p>
            <p className="mt-2 text-xs text-slate-500">{reading.location}</p>
            <p className="mt-1 text-xs text-slate-400">
              Recorded {reading.recordedAt}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
        These readings are demonstration values, not live sensor readings or
        verified environmental assessments. Real monitoring requires calibrated
        equipment, suitable sampling procedures and validated records.
      </div>
    </div>
  );
}
