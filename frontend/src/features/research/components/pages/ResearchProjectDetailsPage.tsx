import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Wallet } from "lucide-react";
import ResearchPageHeader from "../components/ResearchPageHeader";
import ResearchStatusBadge from "../components/ResearchStatusBadge";
import { demoMilestones, demoResearchProjects } from "../research.data";
import { formatResearchCurrency, formatResearchDate } from "../research.utils";

export default function ResearchProjectDetailsPage() {
  const { projectId } = useParams();
  const project = demoResearchProjects.find((item) => item.id === projectId);

  if (!project) {
    return <div className="rounded-xl border p-8 text-center">Research project not found.</div>;
  }

  const milestones = demoMilestones.filter((item) => item.projectId === project.id);

  return (
    <div>
      <ResearchPageHeader
        title={project.title}
        description={`${project.code} · ${project.department}`}
        action={<Link to="/admin/research/projects" className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm"><ArrowLeft size={16} /> Back to projects</Link>}
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-bold">Project overview</h2>
            <ResearchStatusBadge status={project.status} />
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <p className="text-sm"><span className="block text-xs text-slate-500">Principal investigator</span><strong>{project.principalInvestigator}</strong></p>
            <p className="text-sm"><span className="block text-xs text-slate-500">Research category</span><strong>{project.category}</strong></p>
            <p className="text-sm"><span className="block text-xs text-slate-500">Start date</span><strong>{formatResearchDate(project.startDate)}</strong></p>
            <p className="text-sm"><span className="block text-xs text-slate-500">End date</span><strong>{formatResearchDate(project.endDate)}</strong></p>
          </div>
        </div>
        <div className="rounded-2xl border bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <Wallet className="text-indigo-600" />
          <h2 className="mt-3 font-bold">Project budget</h2>
          <p className="mt-4 text-2xl font-bold">{formatResearchCurrency(project.budget)}</p>
          <p className="mt-2 text-sm text-slate-500">Spent: {formatResearchCurrency(project.spent)}</p>
          <p className="mt-1 text-sm text-slate-500">Remaining: {formatResearchCurrency(project.budget - project.spent)}</p>
          <div className="mt-5 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-indigo-600" style={{ width: `${project.progress}%` }} /></div>
          <p className="mt-2 text-xs text-slate-500">{project.progress}% overall progress</p>
        </div>
      </div>
      <section className="mt-6 rounded-2xl border bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-bold">Project milestones</h2>
        <div className="mt-4 space-y-4">
          {milestones.map((milestone) => (
            <div key={milestone.id} className="flex items-center justify-between gap-4 border-b pb-3 last:border-0 dark:border-slate-800">
              <div className="flex items-center gap-3"><CalendarDays className="text-indigo-600" size={18} /><div><p className="text-sm font-semibold">{milestone.title}</p><p className="text-xs text-slate-500">Due {formatResearchDate(milestone.dueDate)}</p></div></div>
              <span className={`text-xs font-semibold ${milestone.completed ? "text-emerald-600" : "text-amber-600"}`}>{milestone.completed ? "Completed" : "Upcoming"}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
