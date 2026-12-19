import { BedDouble, Users, Wrench, ClipboardList, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import AccommodationStatCard from "../components/AccommodationStatCard";
import { hostels, hostelRooms, maintenanceRequests, accommodationApplications } from "../accommodation.data";
import RoomOccupancyBar from "../components/RoomOccupancyBar";
import { ACCOMMODATION_ROUTES } from "../accommodation.constants";

export default function WardenDashboardPage() {
  const capacity = hostels.reduce((sum, item) => sum + item.capacity, 0);
  const occupied = hostels.reduce((sum, item) => sum + item.occupied, 0);

  return (
    <div className="space-y-7">
      <AccommodationSectionHeader title="Warden Dashboard" description="Monitor residential operations, occupancy, applications and maintenance." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AccommodationStatCard title="Total hostels" value={hostels.length} description="Managed residences" icon={BedDouble} />
        <AccommodationStatCard title="Residents" value={occupied} description="Currently recorded occupants" icon={Users} color="text-emerald-600 bg-emerald-50" />
        <AccommodationStatCard title="Pending applications" value={accommodationApplications.filter((item) => item.status === "pending").length} description="Awaiting review" icon={ClipboardList} color="text-violet-600 bg-violet-50" />
        <AccommodationStatCard title="Open maintenance" value={maintenanceRequests.filter((item) => item.status === "open" || item.status === "in_progress").length} description="Requires attention" icon={Wrench} color="text-amber-600 bg-amber-50" />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex items-center justify-between">
          <div><h2 className="font-bold text-slate-900">Residential occupancy</h2><p className="text-sm text-slate-500">Summary across all demo residences.</p></div>
          <Link to={ACCOMMODATION_ROUTES.occupancy} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700">Details <ArrowRight size={15} /></Link>
        </div>
        <RoomOccupancyBar occupied={occupied} capacity={capacity} />
        <div className="mt-3 flex justify-between text-xs text-slate-500"><span>{occupied} occupied places</span><span>{capacity - occupied} places remaining</span></div>
      </section>

      <section>
        <h2 className="mb-4 font-bold text-slate-900">Hostel overview</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {hostels.map((hostel) => (
            <div key={hostel.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex justify-between gap-3">
                <div><h3 className="font-bold text-slate-900">{hostel.name}</h3><p className="mt-1 text-xs text-slate-500">{hostel.location} · Warden: {hostel.warden}</p></div>
                <span className="text-sm font-semibold text-slate-700">{hostel.occupied}/{hostel.capacity}</span>
              </div>
              <div className="mt-4"><RoomOccupancyBar occupied={hostel.occupied} capacity={hostel.capacity} /></div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Link to={ACCOMMODATION_ROUTES.allocations} className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 hover:border-blue-300">Manage allocations <ArrowRight className="inline" size={15} /></Link>
        <Link to={ACCOMMODATION_ROUTES.checkInOut} className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 hover:border-blue-300">Check-in / check-out <ArrowRight className="inline" size={15} /></Link>
        <Link to={ACCOMMODATION_ROUTES.visitors} className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 hover:border-blue-300">Visitor register <ArrowRight className="inline" size={15} /></Link>
        <Link to={ACCOMMODATION_ROUTES.reports} className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 hover:border-blue-300">Accommodation reports <ArrowRight className="inline" size={15} /></Link>
      </div>

      <p className="text-xs text-slate-400">Demo room records loaded: {hostelRooms.length}. Connect the backend for live occupancy and allocation records.</p>
    </div>
  );
}
