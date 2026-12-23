import { useState } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import TransportSectionHeader from "../components/TransportSectionHeader";
import { demoDrivers, demoRoutes, demoTrips, demoVehicles } from "../transport.data";

export default function DriverTripsPage() {
  const driver = demoDrivers[0];
  const [tripStatuses, setTripStatuses] = useState<Record<string, string>>(
    Object.fromEntries(demoTrips.filter((trip) => trip.driverId === driver.id).map((trip) => [trip.id, trip.status])),
  );

  const trips = demoTrips.filter((trip) => trip.driverId === driver.id);

  function updateTrip(tripId: string, status: string) {
    setTripStatuses((current) => ({ ...current, [tripId]: status }));
  }

  return (
    <div>
      <TransportSectionHeader title="My Trips" description="Review your assigned trips and update the local demonstration status." />
      <div className="space-y-4">
        {trips.map((trip) => {
          const route = demoRoutes.find((item) => item.id === trip.routeId);
          const vehicle = demoVehicles.find((item) => item.id === trip.vehicleId);
          const status = tripStatuses[trip.id] ?? trip.status;

          return (
            <article key={trip.id} className="rounded-2xl border bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-blue-700">{trip.id}</p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">{route?.name ?? "Unassigned route"}</h2>
                  <p className="mt-1 text-sm text-slate-500">{route?.origin} → {route?.destination}</p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">{status.replace("_", " ")}</span>
              </div>
              <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
                <p className="flex items-center gap-2 text-slate-600"><Clock size={15} /> {trip.date} · {trip.departureTime}</p>
                <p className="text-slate-600">Vehicle: <strong>{vehicle?.registration ?? "Unassigned"}</strong></p>
                <p className="text-slate-600">Passengers: <strong>{trip.passengers}</strong></p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button onClick={() => updateTrip(trip.id, "in_progress")} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white">Start trip</button>
                <button onClick={() => updateTrip(trip.id, "completed")} className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-700"><CheckCircle2 size={15} /> Complete trip</button>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-slate-500">Trip status changes are held in page state only. A production system must record trip events on the server.</p>
    </div>
  );
}
