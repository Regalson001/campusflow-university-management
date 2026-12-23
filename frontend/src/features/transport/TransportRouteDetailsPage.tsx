import { ArrowLeft, Clock, MapPin, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import RouteStatusBadge from "../components/RouteStatusBadge";
import { demoRoutes, demoVehicles } from "../transport.data";
import { formatKES } from "../transport.utils";

export default function TransportRouteDetailsPage() {
  const { routeId } = useParams();
  const route = demoRoutes.find((item) => item.id === routeId);
  const vehicle = route ? demoVehicles.find((item) => item.id === route.vehicleId) : undefined;

  if (!route) {
    return <div className="rounded-2xl border bg-white p-8 text-center">Route not found.</div>;
  }

  return (
    <div className="space-y-6">
      <Link to="/student/transport/routes" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
        <ArrowLeft size={16} /> Back to routes
      </Link>

      <div className="rounded-2xl bg-gradient-to-r from-blue-950 to-blue-700 p-7 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-blue-200">{route.code}</p>
            <h1 className="mt-2 text-3xl font-bold">{route.name}</h1>
            <p className="mt-2 text-blue-100">{route.origin} → {route.destination}</p>
          </div>
          <RouteStatusBadge status={route.status} />
        </div>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-blue-100">{route.description}</p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-5">
          <Clock className="text-blue-700" />
          <p className="mt-3 text-sm text-slate-500">Departure times</p>
          <p className="mt-1 font-semibold">{route.departureTimes.join(", ")}</p>
        </div>
        <div className="rounded-xl border bg-white p-5">
          <Users className="text-blue-700" />
          <p className="mt-3 text-sm text-slate-500">Passenger capacity</p>
          <p className="mt-1 font-semibold">{route.passengers} / {route.capacity}</p>
        </div>
        <div className="rounded-xl border bg-white p-5">
          <MapPin className="text-blue-700" />
          <p className="mt-3 text-sm text-slate-500">One-way fare</p>
          <p className="mt-1 font-semibold">{formatKES(route.fare)}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border bg-white p-6">
          <h2 className="font-bold text-slate-900">Route stops</h2>
          <ol className="mt-5 space-y-4">
            {route.stops.map((stop, index) => (
              <li key={`${stop}-${index}`} className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">{index + 1}</span>
                <span className="text-sm font-medium text-slate-700">{stop}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-2xl border bg-white p-6">
          <h2 className="font-bold text-slate-900">Assigned vehicle</h2>
          {vehicle ? (
            <div className="mt-5 space-y-3 text-sm">
              <p><span className="text-slate-500">Registration:</span> <strong>{vehicle.registration}</strong></p>
              <p><span className="text-slate-500">Vehicle:</span> <strong>{vehicle.model}</strong></p>
              <p><span className="text-slate-500">Capacity:</span> <strong>{vehicle.capacity} seats</strong></p>
              <p><span className="text-slate-500">Status:</span> <strong className="capitalize">{vehicle.status.replace("_", " ")}</strong></p>
            </div>
          ) : <p className="mt-4 text-sm text-slate-500">No vehicle assigned.</p>}
          <p className="mt-6 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
            Times, vehicle details and availability shown here are sample records. Confirm actual departure information with campus transport services.
          </p>
        </section>
      </div>
    </div>
  );
}
