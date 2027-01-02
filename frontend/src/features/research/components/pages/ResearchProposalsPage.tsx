import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import ResearchPageHeader from "../components/ResearchPageHeader";
import ProposalCard from "../components/ProposalCard";
import { demoProposals } from "../research.data";

export default function ResearchProposalsPage() {
  return (
    <div>
      <ResearchPageHeader
        title="Research Proposals"
        description="Track research ideas, funding applications, internal reviews and submission decisions."
        action={<Link to="/admin/research/proposals/create" className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white"><Plus size={16} /> New proposal</Link>}
      />
      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {demoProposals.map((proposal) => <ProposalCard key={proposal.id} proposal={proposal} />)}
      </div>
    </div>
  );
}
