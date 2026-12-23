import { AlertTriangle, BusFront, CalendarCheck, Route } from "lucide-react";
import TransportStatCard from "../components/TransportStatCard";
import TransportSectionHeader from "../components/TransportSectionHeader";
import { demoDrivers, demoIncidents, demoTrips, demoVehicles } from "../transport.data";
import IncidentCard from "../components/IncidentCard";

export default function DriverDashboardPage() {
  const driver = demoDrivers[0];
  const myTrips = demoTrips.filter((trip) => trip.driverId === driver.id);

  return (
    <div>
      <TransportSectionHeader title="Driver Dashboard" description={`Welcome back, ${driver.name}. Here is your transport activity.`} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <TransportStatCard title="Assigned vehicle" value={demoVehicles.find((v) => v.id === driver.vehicleId)?.registration ?? "None"} description="Demo assignment" icon={BusFront} />
        <TransportStatCard title="Today's trips" value={myTrips.length} description="Assigned sample trips" icon={Route} />
        <TransportStatCard title="Completed trips" value={driver.tripsCompleted} description="Demo trip history" icon={CalendarCheck} />
        <TransportStatCard title="Open incidents" value={demoIncidents.filter((item) => item.status !== "resolved").length} description="Transport incident records" icon={AlertTriangle} />
      </div>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-bold text-slate-900">My upcoming trips</h2>
        <div className="overflow-hidden rounded-2xl border bg-white">
          {myTrips.length ? myTrips.map((trip) => (
            <div key={trip.id} className="flex flex-wrap items-center justify-between gap-3 border-b p-5 last:border-0">
              <div>
                <p className="font-semibold text-slate-900">{trip.id}</p>
                <p className="mt-1 text-sm text-slate-500">{trip.date} · {trip.departureTime} – {trip.arrivalTime}</p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">{trip.status.replace("_", " ")}</span>
            </div>
          )) : <p className="p-5 text-sm text-slate-500">No trips assigned.</p>}
        </div>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Recent transport incidents</h2>
        {demoIncidents.map((incident) => <IncidentCard key={incident.id} incident={incident} />)}
      </section>
    </div>
  );
}
