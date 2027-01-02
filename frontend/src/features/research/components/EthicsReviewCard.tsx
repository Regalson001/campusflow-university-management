import type { EthicsApplication } from "../research.types";
import ResearchStatusBadge from "./ResearchStatusBadge";
import { formatResearchDate } from "../research.utils";

export default function EthicsReviewCard({
  application,
}: {
  application: EthicsApplication;
}) {
  const riskStyles = {
    low: "bg-emerald-50 text-emerald-700",
    medium: "bg-amber-50 text-amber-700",
    high: "bg-rose-50 text-rose-700",
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap justify-between gap-3">
        <span className="text-xs font-bold text-indigo-600">
          {application.referenceNumber}
        </span>
        <ResearchStatusBadge status={application.status} />
      </div>
      <h3 className="mt-3 font-bold text-slate-900 dark:text-white">
        {application.projectTitle}
      </h3>
      <p className="mt-2 text-sm text-slate-500">
        Researcher: {application.researcher}
      </p>
      <p className="mt-1 text-sm text-slate-500">{application.committee}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-slate-500">
          Submitted {formatResearchDate(application.submittedDate)}
        </span>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${riskStyles[application.riskLevel]}`}>
          {application.riskLevel.toUpperCase()} RISK
        </span>
      </div>
    </article>
  );
}
