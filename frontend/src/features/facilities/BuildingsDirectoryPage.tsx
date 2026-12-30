import { useMemo, useState } from "react";
import { Search, Plus, Building2 } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import BuildingCard from "../components/BuildingCard";
import FacilityEmptyState from "../components/FacilityEmptyState";
import { demoBuildings } from "../facilities.data";
import type { CampusBuilding } from "../facilities.types";

export default function BuildingsDirectoryPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<CampusBuilding | null>(null);

  const filtered = useMemo(
    () =>
      demoBuildings.filter((building) => {
        const query = search.toLowerCase();

        const matchesSearch =
          building.name.toLowerCase().includes(query) ||
          building.code.toLowerCase().includes(query) ||
          building.location.toLowerCase().includes(query);

        return matchesSearch && (status === "all" || building.status === status);
      }),
    [search, status],
  );

  return (
    <div>
      <FacilitiesPageHeader
        title="Buildings directory"
        description="Browse registered university buildings and review their operational status, capacity and location."
        action={
          <button
            type="button"
            onClick={() =>
              window.alert(
                "Building creation will be connected to the backend in a future implementation.",
              )
            }
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Plus size={16} /> Add building
          </button>
        }
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search buildings, codes or locations..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-400"
        >
          <option value="all">All statuses</option>
          <option value="operational">Operational</option>
          <option value="maintenance">Under maintenance</option>
          <option value="unavailable">Unavailable</option>
          <option value="under_inspection">Under inspection</option>
        </select>
      </div>

      {filtered.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((building) => (
            <BuildingCard
              key={building.id}
              building={building}
              onView={setSelected}
            />
          ))}
        </div>
      ) : (
        <FacilityEmptyState
          title="No buildings found"
          description="Try a different search phrase or status filter."
        />
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400">
                  {selected.code}
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  {selected.name}
                </h2>
              </div>
              <Building2 className="text-indigo-500" />
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              {selected.description}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-slate-400">Location</dt>
                <dd className="mt-1 font-semibold text-slate-800">
                  {selected.location}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Capacity</dt>
                <dd className="mt-1 font-semibold text-slate-800">
                  {selected.capacity}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Floors</dt>
                <dd className="mt-1 font-semibold text-slate-800">
                  {selected.floors}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Manager</dt>
                <dd className="mt-1 font-semibold text-slate-800">
                  {selected.manager}
                </dd>
              </div>
            </dl>

            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Close details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
