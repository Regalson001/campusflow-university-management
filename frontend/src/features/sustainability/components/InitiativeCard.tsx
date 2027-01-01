
import { Leaf, MapPin, Wallet } from "lucide-react";
import type { ConservationProject } from "../sustainability.types";
import SustainabilityStatusBadge from "./SustainabilityStatusBadge";
import SustainabilityProgress from "./SustainabilityProgress";
import { formatKES } from "../sustainability.utils";

export default function InitiativeCard({
  project,
}: {
  project: ConservationProject;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between">
        <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
          <Leaf size={21} />
        </div>
        <SustainabilityStatusBadge status={project.status} />
      </div>
      <h3 className="mt-4 font-bold text-slate-900 dark:text-white">
        {project.title}
      </h3>
      <p className="mt-2 text-sm text-slate-500">{project.description}</p>
      <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
        <MapPin size={14} /> {project.location}
      </p>
      <div className="mt-5">
        <SustainabilityProgress
          value={project.achieved}
          max={project.target}
          label={`${project.achieved} / ${project.target} ${project.unit}`}
        />
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <Wallet size={14} /> Budget: {formatKES(project.budgetKES)}
      </p>
    </article>
  );
}
