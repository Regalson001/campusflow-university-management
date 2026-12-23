import { useState, type FormEvent } from "react";
import { CheckCircle2, CalendarClock } from "lucide-react";
import TransportSectionHeader from "../components/TransportSectionHeader";
import { demoDrivers, demoRoutes, demoTrips, demoVehicles } from "../transport.data";

export default function TripSchedulingPage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    routeId: demoRoutes[0]?.id ?? "",
    vehicleId: demoVehicles[0]?.id ?? "",
    driverId: demoDrivers[0]?.id ?? "",
    date: "2026-12-23",
    departureTime: "08:00",
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <div>
      <TransportSectionHeader title="Trip Scheduling" description="Prepare a sample transport trip by selecting a route, vehicle and driver." />
      {saved && <div className="mb-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800"><CheckCircle2 size={18} /> Demo schedule prepared. It has not been saved to a server.</div>}
      <form onSubmit={submit} className="max-w-3xl space-y-5 rounded-2xl border bg-white p-6">
        <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4 text-sm text-blue-800"><CalendarClock size={20} /> Check vehicle availability and driver duty status before confirming real trips.</div>
        <label className="block text-sm font-medium">Route
          <select required value={form.routeId} onChange={(e) => setForm({ ...form, routeId: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3">
            {demoRoutes.map((route) => <option key={route.id} value={route.id}>{route.name}</option>)}
          </select>
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">Vehicle
            <select required value={form.vehicleId} onChange={(e) => setForm({ ...form, vehicleId: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3">
              {demoVehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.registration} — {vehicle.model}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">Driver
            <select required value={form.driverId} onChange={(e) => setForm({ ...form, driverId: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3">
              {demoDrivers.map((driver) => <option key={driver.id} value={driver.id}>{driver.name}</option>)}
            </select>
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">Trip date
            <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3" />
          </label>
          <label className="block text-sm font-medium">Departure time
            <input required type="time" value={form.departureTime} onChange={(e) => setForm({ ...form, departureTime: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3" />
          </label>
        </div>
        <button type="submit" className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white">Prepare demo schedule</button>
        <p className="text-xs text-slate-500">Current sample trip records: {demoTrips.length}. This form does not create a persistent trip.</p>
      </form>
    </div>
  );
}
