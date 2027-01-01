
import { Sun, Zap } from "lucide-react";
import { demoConservationProjects } from "../sustainability.data";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";
import InitiativeCard from "../components/InitiativeCard";

export default function EnergyProjectsPage() {
  const projects = demoConservationProjects.filter((item) => item.category === "energy");

  return (
    <div>
      <SustainabilityPageHeader
        title="Energy Efficiency Projects"
        description="Coordinate energy conservation programmes, efficient equipment upgrades and renewable energy initiatives."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <Sun className="text-amber-500" size={26} />
          <h2 className="mt-3 font-bold text-slate-900 dark:text-white">Renewable energy</h2>
          <p className="mt-1 text-sm text-slate-500">Plan solar and other suitable renewable energy projects.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <Zap className="text-indigo-600" size={26} />
          <h2 className="mt-3 font-bold text-slate-900 dark:text-white">Energy efficiency</h2>
          <p className="mt-1 text-sm text-slate-500">Monitor lighting, equipment and building efficiency improvements.</p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => <InitiativeCard key={project.id} project={project} />)}
      </div>
    </div>
  );
}
