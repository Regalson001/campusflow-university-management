import { BarChart3, BusFront, Route, Users } from "lucide-react";
import TransportSectionHeader from "../components/TransportSectionHeader";
import TransportStatCard from "../components/TransportStatCard";
import { demoDrivers, demoIncidents, demoRoutes, demoTrips, demoVehicles } from "../transport.data";

export default function TransportReportsPage() {
  const totalCapacity = demoVehicles.reduce((sum, vehicle) => sum + vehicle.capacity, 0);
  const totalPassengers = demoRoutes.reduce((sum, route) => sum + route.passengers, 0);
  const completedTrips = demoTrips.filter((trip) => trip.status === "completed").length;
  const openIncidents = demoIncidents.filter((incident) => incident.status !== "resolved").length;

  const reportRows: Array<[string, string | number]> = [
    ["Registered routes", demoRoutes.length],
    ["Registered vehicles", demoVehicles.length],
    ["Registered drivers", demoDrivers.length],
    ["Scheduled sample trips", demoTrips.length],
    ["Completed sample trips", completedTrips],
    ["Open incident records", openIncidents],
    ["Combined vehicle capacity", totalCapacity],
    ["Passengers across sample routes", totalPassengers],
  ];

  return (
    <div>
      <TransportSectionHeader title="Transport Reports" description="Summary indicators generated from the demonstration transport records." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <TransportStatCard title="Routes" value={demoRoutes.length} description="Sample route records" icon={Route} />
        <TransportStatCard title="Vehicles" value={demoVehicles.length} description="Sample fleet records" icon={BusFront} />
        <TransportStatCard title="Drivers" value={demoDrivers.length} description="Sample driver records" icon={Users} />
        <TransportStatCard title="Open incidents" value={openIncidents} description="Unresolved sample records" icon={BarChart3} />
      </div>
      <div className="mt-8 overflow-hidden rounded-2xl border bg-white">
        <div className="border-b p-5"><h2 className="font-bold text-slate-900">Operational summary</h2></div>
        <div className="divide-y">
          {reportRows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
              <span className="text-slate-600">{label}</span>
              <strong className="text-slate-900">{value}</strong>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-4 text-xs text-slate-500">These are frontend demo metrics, not official institutional transport statistics.</p>
    </div>
  );
}
