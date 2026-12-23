import { CalendarDays, Clock } from "lucide-react";
import TransportSectionHeader from "../components/TransportSectionHeader";
import RouteStatusBadge from "../components/RouteStatusBadge";
import { demoRoutes } from "../transport.data";

export default function TransportSchedulePage() {
  return (
    <div>
      <TransportSectionHeader title="Transport Schedule" description="Review sample departure times and route information." />
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Route</th>
                <th className="px-5 py-4">Departure times</th>
                <th className="px-5 py-4">Destination</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {demoRoutes.map((route) => (
                <tr key={route.id}>
                  <td className="px-5 py-4 font-semibold text-slate-800">{route.name}</td>
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-2 text-slate-600"><Clock size={15} /> {route.departureTimes.join(", ")}</span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{route.destination}</td>
                  <td className="px-5 py-4"><RouteStatusBadge status={route.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <CalendarDays size={14} /> These are demonstration schedules, not confirmed live departures.
      </p>
    </div>
  );
}
