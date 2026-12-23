import { AlertTriangle, BusFront, Route, Users } from "lucide-react";
import TransportSectionHeader from "../components/TransportSectionHeader";
import TransportStatCard from "../components/TransportStatCard";
import VehicleStatusBadge from "../components/VehicleStatusBadge";
import { demoIncidents, demoRoutes, demoVehicles, demoDrivers } from "../transport.data";

export default function AdminTransportDashboardPage() {
  const activeRoutes = demoRoutes.filter((route) => route.status === "active").length;
  const availableVehicles = demoVehicles.filter((vehicle) => vehicle.status === "available").length;

  return (
    <div>
      <TransportSectionHeader title="Transport Administration" description="Monitor campus routes, vehicles, drivers and transport operations." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <TransportStatCard title="Total routes" value={demoRoutes.length} description="Configured routes" icon={Route} />
        <TransportStatCard title="Active routes" value={activeRoutes} description="Currently marked active" icon={BusFront} />
        <TransportStatCard title="Available vehicles" value={availableVehicles} description="Not currently assigned to trips" icon={BusFront} />
        <TransportStatCard title="Registered drivers" value={demoDrivers.length} description="Sample driver records" icon={Users} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border bg-white p-5">
          <h2 className="font-bold text-slate-900">Fleet status</h2>
          <div className="mt-4 space-y-4">
            {demoVehicles.map((vehicle) => (
              <div key={vehicle.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0">
                <div>
                  <p className="font-semibold text-slate-800">{vehicle.registration}</p>
                  <p className="text-xs text-slate-500">{vehicle.model}</p>
                </div>
                <VehicleStatusBadge status={vehicle.status} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-5">
          <h2 className="flex items-center gap-2 font-bold text-slate-900"><AlertTriangle size={18} /> Outstanding incidents</h2>
          <div className="mt-4 space-y-4">
            {demoIncidents.filter((incident) => incident.status !== "resolved").map((incident) => (
              <div key={incident.id} className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-800">{incident.title}</p>
                <p className="mt-1 text-sm text-slate-500">{incident.description}</p>
                <p className="mt-2 text-xs capitalize text-slate-400">{incident.severity} priority · {incident.status}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
