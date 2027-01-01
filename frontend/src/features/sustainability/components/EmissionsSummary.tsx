
import type { EmissionRecord } from "../sustainability.types";
import { calculateEmissions } from "../sustainability.utils";
import { EMISSION_SCOPE_LABELS } from "../sustainability.constants";

export default function EmissionsSummary({
  records,
}: {
  records: EmissionRecord[];
}) {
  const total = calculateEmissions(records);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm text-slate-500">Estimated recorded emissions</p>
      <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
        {(total / 1000).toFixed(2)} tonnes CO₂e
      </p>
      <p className="mt-1 text-xs text-slate-500">
        Calculated from sample activity data and illustrative emission factors.
      </p>
      <div className="mt-5 space-y-3">
        {(["scope_1", "scope_2", "scope_3"] as const).map((scope) => {
          const scopeTotal = calculateEmissions(
            records.filter((record) => record.scope === scope),
          );

          return (
            <div key={scope} className="flex justify-between gap-3 text-sm">
              <span className="text-slate-500">
                {EMISSION_SCOPE_LABELS[scope]}
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {(scopeTotal / 1000).toFixed(2)} t
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
