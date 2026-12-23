import { useState } from "react";
import { Plus, Search } from "lucide-react";
import TransportSectionHeader from "../components/TransportSectionHeader";
import RouteStatusBadge from "../components/RouteStatusBadge";
import { demoRoutes } from "../transport.data";

export default function RouteManagementPage() {
  const [search, setSearch] = useState("");

  const routes = demoRoutes.filter((route) =>
    `${route.name} ${route.code} ${route.destination}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <TransportSectionHeader
        title="Route Management"
        description="Review campus transport routes and their operational details."
        action={<button onClick={() => window.alert("Connect this action to the route creation API.")} className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={16} /> Add route</button>}
      />
      <div className="mb-5 flex items-center gap-2 rounded-xl border bg-white px-3">
        <Search size={17} className="text-slate-400" />
        <input value={search} onChange={(event) => setSearch(event.target.value)} className="w-full py-3 text-sm outline-none" placeholder="Search routes..." />
      </div>
      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Route</th>
              <th className="px-5 py-4">Origin / Destination</th>
              <th className="px-5 py-4">Capacity</th>
              <th className="px-5 py-4">Fare</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {routes.map((route) => (
              <tr key={route.id}>
                <td className="px-5 py-4"><p className="font-semibold">{route.name}</p><p className="text-xs text-slate-400">{route.code}</p></td>
                <td className="px-5 py-4 text-slate-600">{route.origin} → {route.destination}</td>
                <td className="px-5 py-4">{route.passengers}/{route.capacity}</td>
                <td className="px-5 py-4">KES {route.fare.toLocaleString()}</td>
                <td className="px-5 py-4"><RouteStatusBadge status={route.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
