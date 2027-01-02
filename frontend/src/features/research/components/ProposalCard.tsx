import type { ResearchProposal } from "../research.types";
import { formatResearchCurrency, formatResearchDate } from "../research.utils";
import ResearchStatusBadge from "./ResearchStatusBadge";

export default function ProposalCard({
  proposal,
}: {
  proposal: ResearchProposal;
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-indigo-600">{proposal.id}</span>
        <ResearchStatusBadge status={proposal.status} />
      </div>
      <h3 className="mt-3 font-bold text-slate-900 dark:text-white">
        {proposal.title}
      </h3>
      <p className="mt-2 text-sm text-slate-500">{proposal.investigator}</p>
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-xs text-slate-500">Funding requested</p>
          <strong>{formatResearchCurrency(proposal.requestedAmount)}</strong>
        </div>
        <div>
          <p className="text-xs text-slate-500">Deadline</p>
          <strong>{formatResearchDate(proposal.deadline)}</strong>
        </div>
      </div>
      <p className="mt-4 text-xs text-slate-500">{proposal.fundingAgency}</p>
    </article>
  );
}
