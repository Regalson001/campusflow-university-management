import ResearchPageHeader from "../components/ResearchPageHeader";
import GrantCard from "../components/GrantCard";
import { demoGrants } from "../research.data";
import { formatResearchCurrency } from "../research.utils";

export default function ResearchGrantsPage() {
  const total = demoGrants.reduce((sum, grant) => sum + grant.awardAmount, 0);
  const released = demoGrants.reduce((sum, grant) => sum + grant.releasedAmount, 0);
  const spent = demoGrants.reduce((sum, grant) => sum + grant.spentAmount, 0);

  return (
    <div>
      <ResearchPageHeader title="Research Grants & Awards" description="Monitor awarded funding, funders, disbursements and grant utilization." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[["Total awards", total], ["Funds released", released], ["Funds spent", spent]].map(([label, amount]) => <div key={label} className="rounded-xl border bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-xl font-bold">{formatResearchCurrency(Number(amount))}</p></div>)}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {demoGrants.map((grant) => <GrantCard key={grant.id} grant={grant} />)}
      </div>
    </div>
  );
}
