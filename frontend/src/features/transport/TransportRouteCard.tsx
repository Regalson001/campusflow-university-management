import { ArrowRight, Clock, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import type { TransportRoute } from "../transport.types";
import { formatKES } from "../transport.utils";
import RouteStatusBadge from "./RouteStatusBadge";

export default function TransportRouteCard({ route }: { route: TransportRoute }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            {route.code}
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900">{route.name}</h3>
        </div>
        <RouteStatusBadge status={route.status} />
      </div>

      <div className="mt-5 space-y-3 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <MapPin size={16} />
          {route.origin} <ArrowRight size={14} /> {route.destination}
        </p>
        <p className="flex items-center gap-2">
          <Clock size={16} />
          {route.departureTimes.join(" · ")}
        </p>
        <p className="flex items-center gap-2">
          <Users size={16} />
          {route.passengers}/{route.capacity} passengers
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs text-slate-500">One-way fare</p>
          <p className="font-bold text-slate-900">{formatKES(route.fare)}</p>
        </div>
        <Link
          to={`/student/transport/routes/${route.id}`}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
        >
          View route <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
