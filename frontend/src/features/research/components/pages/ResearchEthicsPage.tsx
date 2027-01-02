import ResearchPageHeader from "../components/ResearchPageHeader";
import EthicsReviewCard from "../components/EthicsReviewCard";
import { demoEthicsApplications } from "../research.data";

export default function ResearchEthicsPage() {
  return (
    <div>
      <ResearchPageHeader title="Research Ethics & Compliance" description="Monitor ethics applications, review stages, committee decisions and research compliance." />
      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        {[
          ["Total applications", demoEthicsApplications.length],
          ["Approved", demoEthicsApplications.filter((item) => item.status === "approved").length],
          ["Awaiting review", demoEthicsApplications.filter((item) => item.status === "pending" || item.status === "under_review").length],
        ].map(([label, value]) => <div key={label} className="rounded-xl border bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></div>)}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {demoEthicsApplications.map((application) => <EthicsReviewCard key={application.id} application={application} />)}
      </div>
    </div>
  );
}
