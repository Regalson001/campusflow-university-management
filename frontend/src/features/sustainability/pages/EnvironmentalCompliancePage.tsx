

import { demoEnvironmentalInspections } from "../sustainability.data";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";
import SustainabilityStatusBadge from "../components/SustainabilityStatusBadge";
import { formatSustainabilityDate } from "../sustainability.utils";

export default function EnvironmentalCompliancePage() {
  return (
    <div>
      <SustainabilityPageHeader
        title="Environmental Compliance"
        description="Review sample environmental inspections, findings and corrective actions."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {(["passed", "failed", "pending"] as const).map((status) => (
          <div key={status} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm capitalize text-slate-500">{status} inspections</p>
            <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              {demoEnvironmentalInspections.filter((item) => item.result === status).length}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {demoEnvironmentalInspections.map((inspection) => (
          <article key={inspection.id} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">{inspection.title}</h2>
                <p className="mt-1 text-xs text-slate-500">{inspection.id} · {inspection.location}</p>
              </div>
              <SustainabilityStatusBadge status={inspection.result} />
            </div>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{inspection.findings}</p>
            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">
              <p className="font-semibold text-slate-800 dark:text-white">Corrective action</p>
              <p className="mt-1 text-slate-500">{inspection.correctiveAction}</p>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {inspection.inspector} · {formatSustainabilityDate(inspection.inspectionDate)}
            </p>
          </article>
        ))}
      </div>
      <p className="mt-5 rounded-xl bg-amber-50 p-4 text-xs text-amber-900">
        Sample inspection records are not evidence of regulatory compliance.
        Connect this module to verified inspections, supporting documents and
        authorized compliance officers before institutional use.
      </p>
    </div>
  );
}

import { demoEnvironmentalInspections } from "../sustainability.data";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";
import SustainabilityStatusBadge from "../components/SustainabilityStatusBadge";
import { formatSustainabilityDate } from "../sustainability.utils";

export default function EnvironmentalCompliancePage() {
  return (
    <div>
      <SustainabilityPageHeader
        title="Environmental Compliance"
        description="Review sample environmental inspections, findings and corrective actions."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {(["passed", "failed", "pending"] as const).map((status) => (
          <div key={status} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm capitalize text-slate-500">{status} inspections</p>
            <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              {demoEnvironmentalInspections.filter((item) => item.result === status).length}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {demoEnvironmentalInspections.map((inspection) => (
          <article key={inspection.id} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">{inspection.title}</h2>
                <p className="mt-1 text-xs text-slate-500">{inspection.id} · {inspection.location}</p>
              </div>
              <SustainabilityStatusBadge status={inspection.result} />
            </div>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{inspection.findings}</p>
            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">
              <p className="font-semibold text-slate-800 dark:text-white">Corrective action</p>
              <p className="mt-1 text-slate-500">{inspection.correctiveAction}</p>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {inspection.inspector} · {formatSustainabilityDate(inspection.inspectionDate)}
            </p>
          </article>
        ))}
      </div>
      <p className="mt-5 rounded-xl bg-amber-50 p-4 text-xs text-amber-900">
        Sample inspection records are not evidence of regulatory compliance.
        Connect this module to verified inspections, supporting documents and
        authorized compliance officers before institutional use.
      </p>
    </div>
  );
}
