import { ArrowRight, BedDouble, ClipboardList, Wrench, Megaphone } from "lucide-react";
import { Link } from "react-router-dom";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import AccommodationStatCard from "../components/AccommodationStatCard";
import HostelCard from "../components/HostelCard";
import { hostels, accommodationApplications, maintenanceRequests, hostelAnnouncements } from "../accommodation.data";
import { ACCOMMODATION_ROUTES } from "../accommodation.constants";

export default function AccommodationDashboardPage() {
  const myApplication = accommodationApplications.find((item) => item.studentId === "CS/2026/001");

  return (
    <div className="space-y-7">
      <AccommodationSectionHeader
        title="Accommodation Dashboard"
        description="Explore campus residences, manage your room and access residential services."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AccommodationStatCard title="Hostels" value={hostels.length} description="Registered residences" icon={BedDouble} />
        <AccommodationStatCard title="Available rooms" value={hostels.reduce((sum, hostel) => sum + hostel.availableRooms, 0)} description="Across listed hostels" icon={BedDouble} color="text-emerald-600 bg-emerald-50" />
        <AccommodationStatCard title="My application" value={myApplication?.status ?? "Not submitted"} description={myApplication?.id ?? "Start an application"} icon={ClipboardList} color="text-violet-600 bg-violet-50" />
        <AccommodationStatCard title="Maintenance" value={maintenanceRequests.filter((item) => item.studentId === "CS/2026/001").length} description="Requests submitted" icon={Wrench} color="text-amber-600 bg-amber-50" />
      </div>

      <section className="rounded-2xl bg-gradient-to-r from-blue-950 to-indigo-800 p-6 text-white sm:p-8">
        <p className="text-sm font-semibold text-blue-200">Your residential services</p>
        <h2 className="mt-2 max-w-2xl text-2xl font-bold">Find a place to live, learn and thrive on campus.</h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">Browse hostels, submit an accommodation application and keep track of your residential arrangements.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={ACCOMMODATION_ROUTES.hostels} className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-900 hover:bg-blue-50">Explore hostels</Link>
          <Link to={ACCOMMODATION_ROUTES.apply} className="rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Apply for accommodation</Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Featured residences</h2>
            <p className="text-sm text-slate-500">Explore accommodation options around campus.</p>
          </div>
          <Link to={ACCOMMODATION_ROUTES.hostels} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700">View all <ArrowRight size={15} /></Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {hostels.slice(0, 2).map((hostel) => <HostelCard key={hostel.id} hostel={hostel} />)}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2">
          <Megaphone className="text-blue-600" size={20} />
          <h2 className="font-bold text-slate-900">Latest hostel announcements</h2>
        </div>
        <div className="mt-4 space-y-4">
          {hostelAnnouncements.slice(0, 2).map((announcement) => (
            <div key={announcement.id} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
              <p className="font-semibold text-slate-800">{announcement.title}</p>
              <p className="mt-1 text-sm text-slate-500">{announcement.message}</p>
            </div>
          ))}
        </div>
        <Link to={ACCOMMODATION_ROUTES.announcements} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">All announcements <ArrowRight size={15} /></Link>
      </section>
    </div>
  );
}
