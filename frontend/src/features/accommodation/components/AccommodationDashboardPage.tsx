import { ArrowRight, BedDouble, Building2, ClipboardList, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { demoHostels, demoMaintenanceRequests } from "../accommodation.data";
import AccommodationStatCard from "../components/AccommodationStatCard";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import HostelCard from "../components/HostelCard";
import MaintenanceRequestCard from "../components/MaintenanceRequestCard";

export default function AccommodationDashboardPage() {
  const totalCapacity = demoHostels.reduce((sum, hostel) => sum + hostel.capacity, 0);
  const occupied = demoHostels.reduce((sum, hostel) => sum + hostel.occupied, 0);

  const shortcuts = [
    { label: "Browse hostels", to: "/student/accommodation/hostels" },
    { label: "Browse rooms", to: "/student/accommodation/rooms" },
    { label: "Apply for accommodation", to: "/student/accommodation/apply" },
    { label: "Track my application", to: "/student/accommodation/application-status" },
    { label: "Submit maintenance request", to: "/student/accommodation/maintenance" },
  ];

  return (
    <div className="space-y-8">
      <AccommodationSectionHeader
        title="Accommodation"
        description="Explore campus residences and manage your student housing."
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AccommodationStatCard title="Hostels" value={demoHostels.length} description="Registered residences" icon={Building2} />
        <AccommodationStatCard title="Total capacity" value={totalCapacity} description="Available residential spaces" icon={BedDouble} />
        <AccommodationStatCard title="Occupied spaces" value={occupied} description="Current demo occupancy" icon={ClipboardList} />
        <AccommodationStatCard title="Maintenance requests" value={demoMaintenanceRequests.length} description="Recorded requests" icon={Wrench} />
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Available residences</h2>
          <Link className="text-sm font-semibold text-indigo-600" to="/student/accommodation/hostels">
            View all
          </Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {demoHostels.map((hostel) => <HostelCard key={hostel.id} hostel={hostel} />)}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-bold text-slate-900">Accommodation services</h2>
          <div className="space-y-2">
            {shortcuts.map((item) => (
              <Link key={item.to} to={item.to} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700">
                {item.label}<ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 font-bold text-slate-900">Recent maintenance reports</h2>
          <div className="space-y-3">
            {demoMaintenanceRequests.map((request) => (
              <MaintenanceRequestCard key={request.id} request={request} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
