import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Users, Wrench } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import TechnicianCard from "../components/TechnicianCard";
import FacilityEmptyState from "../components/FacilityEmptyState";
import { demoMaintenanceTeams, demoTechnicians } from "../facilities.data";
import { TEAM_CATEGORY_LABELS } from "../facilities.constants";

export default function MaintenanceTeamDetailsPage() {
  const { teamId } = useParams();

  const team = demoMaintenanceTeams.find((item) => item.id === teamId);

  if (!team) {
    return (
      <FacilityEmptyState
        title="Maintenance team not found"
        description="The selected team is not available in the demo records."
      />
    );
  }

  const members = demoTechnicians.filter(
    (technician) => technician.team === team.name,
  );

  return (
    <div>
      <Link
        to="/admin/facilities/teams"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"
      >
        <ArrowLeft size={16} /> Back to teams
      </Link>

      <FacilitiesPageHeader
        title={team.name}
        eyebrow="Maintenance team profile"
        description={team.description}
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Users className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Team members</p>
          <p className="mt-1 text-2xl font-bold">{team.technicianCount}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Wrench className="text-amber-600" />
          <p className="mt-3 text-sm text-slate-500">Active jobs</p>
          <p className="mt-1 text-2xl font-bold">{team.activeJobs}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Team category</p>
          <p className="mt-3 text-lg font-bold text-slate-900">
            {TEAM_CATEGORY_LABELS[team.category]}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Supervisor: {team.supervisor}
          </p>
        </div>
      </div>

      <h2 className="mb-4 text-lg font-bold text-slate-900">
        Listed team members
      </h2>

      {members.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {members.map((technician) => (
            <TechnicianCard key={technician.id} technician={technician} />
          ))}
        </div>
      ) : (
        <FacilityEmptyState title="No technician profiles linked to this team" />
      )}
    </div>
  );
}
