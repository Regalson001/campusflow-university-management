import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import MaintenanceRequestCard from "../components/MaintenanceRequestCard";
import FacilityEmptyState from "../components/FacilityEmptyState";
import { demoMaintenanceRequests } from "../facilities.data";

export default function MaintenanceRequestsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const requests = useMemo(() => {
    const query = search.trim().toLowerCase();

    return demoMaintenanceRequests.filter((request) => {
      const matchesSearch =
        request.title.toLowerCase().includes(query) ||
        request.buildingName.toLowerCase().includes(query) ||
        request.id.toLowerCase().includes(query);

      return matchesSearch && (status === "all" || request.status === status);
    });
  }, [search, status]);

  return (
    <div>
      <FacilitiesPageHeader
        title="Maintenance requests"
        description="Track facility faults and maintenance issues reported across university buildings."
        action={
          <button
            onClick={() =>
              window.alert(
                "Request submission will be enabled after backend integration.",
              )
            }
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Plus size={16} /> New request
          </button>
        }
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_220px]">
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search requests..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-400"
          />
        </div>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-400"
        >
          <option value="all">All statuses</option>
          <option value="submitted">Submitted</option>
          <option value="approved">Approved</option>
          <option value="assigned">Assigned</option>
          <option value="in_progress">In progress</option>
          <option value="on_hold">On hold</option>
          <option value="completed">Completed</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {requests.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {requests.map((request) => (
            <MaintenanceRequestCard
              key={request.id}
              request={request}
              onView={() =>
                window.alert(
                  `${request.id}\n\n${request.title}\n\n${request.description}\n\nStatus: ${request.status}`,
                )
              }
            />
          ))}
        </div>
      ) : (
        <FacilityEmptyState
          title="No maintenance requests found"
          description="There are no requests matching the current filters."
        />
      )}
    </div>
  );
}
