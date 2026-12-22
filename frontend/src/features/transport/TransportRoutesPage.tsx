import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import TransportRouteCard from "../components/TransportRouteCard";
import TransportSectionHeader from "../components/TransportSectionHeader";
import { demoRoutes } from "../transport.data";

export default function TransportRoutesPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const routes = useMemo(() => demoRoutes.filter((route) => {
    const matchesSearch = `${route.name} ${route.origin} ${route.destination} ${route.code}`
      .toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (status === "all" || route.status === status);
  }), [search, status]);

  return (
    <div>
      <TransportSectionHeader title="Transport Routes" description="Explore available campus transport routes and their schedules." />
      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_190px]">
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3">
          <Search size={18} className="text-slate-400" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search routes or destinations..." className="w-full bg-transparent py-3 text-sm outline-none" />
        </div>
        <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm">
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="delayed">Delayed</option>
          <option value="suspended">Suspended</option>
        </select>
      </div>
      {routes.length ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {routes.map((route) => <TransportRouteCard key={route.id} route={route} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
          No routes match your search.
        </div>
      )}
    </div>
  );
}
