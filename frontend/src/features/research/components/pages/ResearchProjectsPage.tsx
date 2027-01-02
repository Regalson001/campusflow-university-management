import { useState } from "react";
import { Search } from "lucide-react";
import ResearchPageHeader from "../components/ResearchPageHeader";
import ResearchProjectCard from "../components/ResearchProjectCard";
import ResearchEmptyState from "../components/ResearchEmptyState";
import { demoResearchProjects } from "../research.data";

export default function ResearchProjectsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = demoResearchProjects.filter((project) => {
    const matchesQuery = `${project.title} ${project.code} ${project.principalInvestigator}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchesQuery && (status === "all" || project.status === status);
  });

  return (
    <div>
      <ResearchPageHeader title="Research Projects" description="Register, monitor and manage institutional research projects." />
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects, codes or investigators..." className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm dark:border-slate-700 dark:bg-slate-900" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-slate-200 px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900">
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="on_hold">On hold</option>
        </select>
      </div>
      {filtered.length ? (
        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => <ResearchProjectCard key={project.id} project={project} />)}
        </div>
      ) : <ResearchEmptyState title="No matching projects" description="Try another project name or status filter." />}
    </div>
  );
}
