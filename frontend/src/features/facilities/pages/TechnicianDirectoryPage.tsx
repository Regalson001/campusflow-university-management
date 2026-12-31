import { useMemo, useState } from "react";
import { Search, Users, Wrench } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import TechnicianCard from "../components/TechnicianCard";
import FacilityEmptyState from "../components/FacilityEmptyState";
import { demoTechnicians } from "../facilities.data";

export default function TechnicianDirectoryPage() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("all");

  const technicians = useMemo(
    () =>
      demoTechnicians.filter((technician) => {
        const query = search.toLowerCase();

        return (
          (technician.name.toLowerCase().includes(query) ||
            technician.team.toLowerCase().includes(query)) &&
          (specialty === "all" || technician.specialty === specialty)
        );
      }),
    [search, specialty],
  );

  return (
    <div>
      <FacilitiesPageHeader
        title="Maintenance technicians"
        description="View maintenance personnel, technical specialties, team assignments and current workloads."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Users className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Registered technicians</p>
          <p className="mt-1 text-2xl font-bold">{demoTechnicians.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Wrench className="text-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">Available technicians</p>
          <p className="mt-1 text-2xl font-bold">
            {demoTechnicians.filter((item) => item.status === "available").length}
          </p>
        </div>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_220px]">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search technicians or teams..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm"
          />
        </div>
        <select
          value={specialty}
          onChange={(event) => setSpecialty(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        >
          <option value="all">All specialties</option>
          <option value="electrical">Electrical</option>
          <option value="plumbing">Plumbing</option>
          <option value="cleaning">Cleaning</option>
          <option value="general">General</option>
          <option value="hvac">HVAC</option>
          <option value="grounds">Grounds</option>
        </select>
      </div>

      {technicians.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {technicians.map((technician) => (
            <TechnicianCard key={technician.id} technician={technician} />
          ))}
        </div>
      ) : (
        <FacilityEmptyState title="No technicians found" />
      )}
    </div>
  );
}
