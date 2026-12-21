import { BedDouble, ClipboardCheck, DoorOpen, Wrench } from "lucide-react";
import { demoAllocations, demoHostels, demoMaintenanceRequests, demoVisitors } from "../accommodation.data";
import AccommodationStatCard from "../components/AccommodationStatCard";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import MaintenanceRequestCard from "../components/MaintenanceRequestCard";

export default function WardenDashboardPage() {
  const occupied = demoHostels.reduce((sum, hostel) => sum + hostel.occupied, 0);
  const capacity = demoHostels.reduce((sum, hostel) => sum + hostel.capacity, 0);
  const pendingMaintenance = demoMaintenanceRequests.filter((item) => item.status !== "resolved").length;
  const checkedIn = demoAllocations.filter((item) => item.status === "checked_in").length;

  return (
    <div className="space-y-8">
      <AccommodationSectionHeader title="Warden dashboard" description="Monitor residential occupancy, student allocations and hostel operations." />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AccommodationStatCard title="Total residents" value={occupied} description="Across demo residences" icon={BedDouble} />
        <AccommodationStatCard title="Residential capacity" value={capacity} description="Total registered spaces" icon={DoorOpen} />
        <AccommodationStatCard title="Checked in" value={checkedIn} description="Demo allocation records" icon={ClipboardCheck} />
        <AccommodationStatCard title="Open maintenance" value={pendingMaintenance} description="Requests requiring attention" icon={Wrench} />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-bold text-slate-900">Residential occupancy</h2>
          <div className="space-y-5">
            {demoHostels.map((hostel) => {
              const percentage = hostel.capacity ? Math.round((hostel.occupied / hostel.capacity) * 100) : 0;
              return (
                <div key={hostel.id}>
                  <div className="mb-2 flex justify-between gap-3 text-sm">
                    <span className="font-medium text-slate-700">{hostel.name}</span>
                    <span className="text-slate-500">{percentage}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${percentage}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{hostel.occupied} / {hostel.capacity} occupied</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-bold text-slate-900">Visitor activity</h2>
          <p className="text-3xl font-bold text-slate-900">{demoVisitors.filter((visitor) => visitor.status === "inside").length}</p>
          <p className="mt-1 text-sm text-slate-500">Visitors currently recorded as inside</p>
          <div className="mt-5 space-y-3">
            {demoVisitors.map((visitor) => (
              <div key={visitor.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-sm">
                <div><p className="font-semibold text-slate-800">{visitor.visitorName}</p><p className="text-xs text-slate-500">Visiting {visitor.studentName}</p></div>
                <span className={`text-xs font-semibold ${visitor.status === "inside" ? "text-emerald-700" : "text-slate-500"}`}>{visitor.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-bold text-slate-900">Maintenance requiring attention</h2>
        <div className="grid gap-3 lg:grid-cols-2">
          {demoMaintenanceRequests.map((request) => <MaintenanceRequestCard key={request.id} request={request} />)}
        </div>
      </section>
    </div>
  );
}
