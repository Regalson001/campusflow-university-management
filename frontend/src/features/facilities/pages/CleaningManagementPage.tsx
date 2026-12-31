import { useMemo, useState } from "react";
import { ClipboardCheck, Search, Users } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import { demoMaintenanceTeams, demoMaintenanceRequests } from "../facilities.data";

export default function CleaningManagementPage() {
  const [search, setSearch] = useState("");

  const team = demoMaintenanceTeams.find((item) => item.category === "cleaning");

  const requests = useMemo(
    () =>
      demoMaintenanceRequests.filter(
        (item) =>
          item.category.toLowerCase().includes("clean") &&
          `${item.title} ${item.buildingName}`
            .toLowerCase()
            .includes(search.toLowerCase()),
      ),
    [search],
  );

  return (
    <div>
      <FacilitiesPageHeader
        title="Cleaning and sanitation"
        description="Coordinate campus cleaning responsibilities and monitor sanitation-related maintenance requests."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Users className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Cleaning team members</p>
          <p className="mt-1 text-2xl font-bold">
            {team?.technicianCount ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Based on sample team records.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ClipboardCheck className="text-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">Active cleaning jobs</p>
          <p className="mt-1 text-2xl font-bold">{team?.activeJobs ?? 0}</p>
        </div>
      </div>

      <div className="relative mb-5">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search sanitation requests..."
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-slate-900">Sanitation work areas</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {["Lecture halls", "Student residences", "Library", "Administration offices", "Washrooms", "Outdoor common areas"].map((area) => (
            <div key={area} className="rounded-xl bg-slate-50 p-4 text-sm font-medium text-slate-700">
              {area}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-5 text-sm text-slate-500">
        Cleaning schedules and checklists are illustrative only; task assignment and verification require backend support.
      </p>

      {requests.length > 0 && (
        <p className="mt-3 text-xs text-slate-400">
          {requests.length} matching sanitation requests found.
        </p>
      )}
    </div>
  );
}
