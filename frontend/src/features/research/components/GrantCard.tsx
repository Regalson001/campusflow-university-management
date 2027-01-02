import type { ResearchGrant } from "../research.types";
import { formatResearchCurrency, getBudgetUtilization } from "../research.utils";
import ResearchStatusBadge from "./ResearchStatusBadge";

export default function GrantCard({ grant }: { grant: ResearchGrant }) {
  const utilization = getBudgetUtilization(grant.spentAmount, grant.awardAmount);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-indigo-600">{grant.id}</span>
        <ResearchStatusBadge status={grant.status} />
      </div>
      <h3 className="mt-3 font-bold text-slate-900 dark:text-white">{grant.title}</h3>
      <p className="mt-1 text-sm text-slate-500">{grant.funder}</p>
      <div className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-slate-500">Award amount</p>
          <p className="mt-1 font-bold">{formatResearchCurrency(grant.awardAmount)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Amount spent</p>
          <p className="mt-1 font-bold">{formatResearchCurrency(grant.spentAmount)}</p>
        </div>
      </div>
      <div className="mt-5">
        <div className="mb-2 flex justify-between text-xs">
          <span className="text-slate-500">Budget utilization</span>
          <strong>{utilization}%</strong>
        </div>
        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${utilization}%` }} />
        </div>
      </div>
    </article>
  );
}
