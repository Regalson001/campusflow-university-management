import { Users, Wrench } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import { demoMaintenanceTeams } from "../facilities.data";
import { TEAM_CATEGORY_LABELS } from "../facilities.constants";

export default function MaintenanceTeamsPage() {
  return (
    <div>
      <FacilitiesPageHeader
        title="Maintenance teams"
        description="Manage the university's technical teams and their operational responsibilities."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {demoMaintenanceTeams.map((team) => (
          <article
            key={team.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Wrench size={22} />
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {team.status}
              </span>
            </div>

            <h2 className="mt-4 font-bold text-slate-900">{team.name}</h2>
            <p className="mt-1 text-sm text-indigo-600">
              {TEAM_CATEGORY_LABELS[team.category]}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {team.description}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <Users size={17} className="text-slate-500" />
                <p className="mt-2 text-lg font-bold text-slate-900">
                  {team.technicianCount}
                </p>
                <p className="text-xs text-slate-500">Technicians</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <Wrench size={17} className="text-slate-500" />
                <p className="mt-2 text-lg font-bold text-slate-900">
                  {team.activeJobs}
                </p>
                <p className="text-xs text-slate-500">Active jobs</p>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              Supervisor:{" "}
              <span className="font-semibold text-slate-800">
                {team.supervisor}
              </span>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
