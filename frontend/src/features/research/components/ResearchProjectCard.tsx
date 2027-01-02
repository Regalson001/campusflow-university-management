import { Link } from "react-router-dom";
import { CalendarDays, FolderKanban } from "lucide-react";
import type { ResearchProject } from "../research.types";
import { formatResearchCurrency, formatResearchDate } from "../research.utils";
import ResearchStatusBadge from "./ResearchStatusBadge";

export default function ResearchProjectCard({
  project,
}: {
  project: ResearchProject;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950">
          <FolderKanban size={20} />
        </span>
        <ResearchStatusBadge status={project.status} />
      </div>
      <p className="mt-4 text-xs font-semibold text-indigo-600">{project.code}</p>
      <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
        {project.title}
      </h3>
      <p className="mt-2 text-sm text-slate-500">
        Principal investigator: {project.principalInvestigator}
      </p>
      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <CalendarDays size={14} />
        {formatResearchDate(project.startDate)} – {formatResearchDate(project.endDate)}
      </div>
      <div className="mt-5">
        <div className="mb-2 flex justify-between text-xs">
          <span className="text-slate-500">Project progress</span>
          <strong>{project.progress}%</strong>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-indigo-600"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>
      <div className="mt-4 flex justify-between text-sm">
        <span className="text-slate-500">Budget</span>
        <strong>{formatResearchCurrency(project.budget)}</strong>
      </div>
      <Link
        to={`/admin/research/projects/${project.id}`}
        className="mt-5 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-800"
      >
        View project →
      </Link>
    </article>
  );
}
