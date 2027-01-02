import {
  Microscope,
  FolderKanban,
  Wallet,
  FileCheck2,
  BookOpen,
  Lightbulb,
} from "lucide-react";
import ResearchPageHeader from "../components/ResearchPageHeader";
import ResearchMetricCard from "../components/ResearchMetricCard";
import ResearchProjectCard from "../components/ResearchProjectCard";
import ResearchStatusBadge from "../components/ResearchStatusBadge";
import {
  demoResearchProjects,
  demoProposals,
  demoGrants,
  demoEthicsApplications,
} from "../research.data";
import { formatResearchCurrency } from "../research.utils";

export default function ResearchDashboardPage() {
  const activeProjects = demoResearchProjects.filter((p) => p.status === "active");
  const totalFunding = demoGrants.reduce((sum, grant) => sum + grant.awardAmount, 0);
  const pendingEthics = demoEthicsApplications.filter(
    (item) => item.status === "pending" || item.status === "under_review",
  ).length;

  return (
    <div className="space-y-7">
      <ResearchPageHeader
        title="Research & Innovation"
        description="Monitor research projects, grants, proposals, ethics approvals and institutional research performance."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ResearchMetricCard label="Research projects" value={demoResearchProjects.length} detail={`${activeProjects.length} currently active`} icon={<FolderKanban />} />
        <ResearchMetricCard label="Total awarded funding" value={formatResearchCurrency(totalFunding)} detail="Across demo grant records" icon={<Wallet />} />
        <ResearchMetricCard label="Pending proposals" value={demoProposals.filter((p) => p.status === "submitted" || p.status === "under_review").length} detail="Awaiting review or decision" icon={<FileCheck2 />} />
        <ResearchMetricCard label="Ethics applications" value={pendingEthics} detail="Pending or under review" icon={<Microscope />} />
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Featured research projects</h2>
            <p className="text-sm text-slate-500">Current institutional research activity</p>
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {demoResearchProjects.map((project) => (
            <ResearchProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-bold">Recent proposals</h2>
          <div className="mt-4 space-y-4">
            {demoProposals.slice(0, 3).map((proposal) => (
              <div key={proposal.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 dark:border-slate-800">
                <div>
                  <p className="text-sm font-semibold">{proposal.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{proposal.investigator}</p>
                </div>
                <ResearchStatusBadge status={proposal.status} />
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-bold">Research outputs</h2>
          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950">
              <BookOpen className="text-indigo-600" />
              <p className="mt-3 text-2xl font-bold">2</p>
              <p className="text-sm text-slate-500">Demo publications</p>
            </div>
            <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950">
              <Lightbulb className="text-amber-600" />
              <p className="mt-3 text-2xl font-bold">2</p>
              <p className="text-sm text-slate-500">IP registrations</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
