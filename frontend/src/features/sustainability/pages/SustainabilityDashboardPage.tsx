
import {
  Leaf,
  Recycle,
  TreePine,
  Cloud,
  Droplets,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  demoWasteRecords,
  demoRecyclingRecords,
  demoLandscapingRecords,
  demoEmissionRecords,
  demoConservationProjects,
  demoCampaigns,
} from "../sustainability.data";
import {
  calculateWasteTotal,
  calculateEmissions,
} from "../sustainability.utils";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";
import SustainabilityStatCard from "../components/SustainabilityStatCard";
import SustainabilityProgress from "../components/SustainabilityProgress";
import EmissionsSummary from "../components/EmissionsSummary";

export default function SustainabilityDashboardPage() {
  const stats = [
    {
      label: "Waste recorded",
      value: `${calculateWasteTotal(demoWasteRecords)} kg`,
      description: "Sample collection records",
      icon: <Recycle size={22} />,
    },
    {
      label: "Recycled materials",
      value: `${demoRecyclingRecords.reduce((sum, item) => sum + item.quantityKg, 0)} kg`,
      description: "Recorded recycling collections",
      icon: <Leaf size={22} />,
    },
    {
      label: "Trees planted",
      value: demoLandscapingRecords.reduce((sum, item) => sum + item.treesPlanted, 0),
      description: "Across sample projects",
      icon: <TreePine size={22} />,
    },
    {
      label: "Estimated emissions",
      value: `${(calculateEmissions(demoEmissionRecords) / 1000).toFixed(2)} t`,
      description: "Illustrative CO₂e estimate",
      icon: <Cloud size={22} />,
      accent: "bg-sky-50 text-sky-600",
    },
  ];

  const links = [
    ["Waste management", "/admin/sustainability/waste"],
    ["Recycling", "/admin/sustainability/recycling"],
    ["Environmental monitoring", "/admin/sustainability/environment"],
    ["Carbon emissions", "/admin/sustainability/emissions"],
    ["Water conservation", "/admin/sustainability/water"],
    ["Energy projects", "/admin/sustainability/energy"],
    ["Campaigns", "/admin/sustainability/campaigns"],
    ["Reports", "/admin/sustainability/reports"],
  ];

  return (
    <div className="space-y-7">
      <SustainabilityPageHeader
        title="Campus Sustainability"
        description="Monitor environmental performance, coordinate green initiatives and measure progress towards a more sustainable university."
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <SustainabilityStatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <EmissionsSummary records={demoEmissionRecords} />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-bold text-slate-900 dark:text-white">
            Sustainability goals
          </h2>
          <div className="mt-5 space-y-5">
            {demoConservationProjects.map((project) => (
              <SustainabilityProgress
                key={project.id}
                value={project.achieved}
                max={project.target}
                label={project.title}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-bold text-slate-900 dark:text-white">
            Current sustainability campaigns
          </h2>
          <div className="mt-4 space-y-4">
            {demoCampaigns.map((campaign) => (
              <div key={campaign.id} className="border-b border-slate-100 pb-3 last:border-0 dark:border-slate-800">
                <div className="flex justify-between gap-3">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {campaign.title}
                  </p>
                  <span className="text-xs capitalize text-emerald-700">
                    {campaign.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {campaign.participants} participants
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-bold text-slate-900 dark:text-white">
            Sustainability services
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {links.map(([label, path]) => (
              <Link
                key={path}
                to={path}
                className="rounded-xl border border-slate-200 p-3 text-sm font-medium text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {label}
                <ArrowRight size={14} className="mt-2 text-emerald-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="rounded-2xl bg-emerald-950 p-6 text-white">
        <div className="flex items-center gap-3">
          <Droplets size={26} className="text-emerald-300" />
          <div>
            <h2 className="font-bold">A greener campus starts with measurable action</h2>
            <p className="mt-1 text-sm text-emerald-100">
              Record, monitor and improve environmental performance across university operations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
