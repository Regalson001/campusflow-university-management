import { Download, FileBarChart } from "lucide-react";
import { demoAllocations, demoHostels, demoMaintenanceRequests } from "../accommodation.data";
import { exportAccommodationCsv } from "../accommodation.utils";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function AccommodationReportsPage() {
  const totalCapacity = demoHostels.reduce((sum, hostel) => sum + hostel.capacity, 0);
  const totalOccupied = demoHostels.reduce((sum, hostel) => sum + hostel.occupied, 0);
  const occupancy = totalCapacity ? Math.round((totalOccupied / totalCapacity) * 100) : 0;

  function exportReport() {
    exportAccommodationCsv(
      demoHostels.map((hostel) => ({
        hostel: hostel.name,
        location: hostel.location,
        capacity: hostel.capacity,
        occupied: hostel.occupied,
        available: hostel.capacity - hostel.occupied,
        occupancyPercent: hostel.capacity ? Math.round((hostel.occupied / hostel.capacity) * 100) : 0,
        status: hostel.status,
      })),
      "campusflow-accommodation-report.csv",
    );
  }

  return (
    <div>
      <AccommodationSectionHeader
        title="Accommodation reports"
        description="Review residential capacity, allocation and maintenance indicators."
        action={
          <button onClick={exportReport} className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
            <Download size={16} /> Export CSV
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Hostels", demoHostels.length],
          ["Total capacity", totalCapacity],
          ["Occupied spaces", totalOccupied],
          ["Overall occupancy", `${occupancy}%`],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center gap-2"><FileBarChart className="text-indigo-600" /><h2 className="font-bold">Allocation summary</h2></div>
          <p className="text-3xl font-bold">{demoAllocations.length}</p>
          <p className="mt-1 text-sm text-slate-500">Demo allocation records</p>
          <p className="mt-4 text-sm text-slate-600">Checked in: {demoAllocations.filter((item) => item.status === "checked_in").length}</p>
          <p className="mt-1 text-sm text-slate-600">Awaiting check-in: {demoAllocations.filter((item) => item.status === "allocated").length}</p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center gap-2"><FileBarChart className="text-indigo-600" /><h2 className="font-bold">Maintenance summary</h2></div>
          <p className="text-3xl font-bold">{demoMaintenanceRequests.length}</p>
          <p className="mt-1 text-sm text-slate-500">Recorded maintenance requests</p>
          <p className="mt-4 text-sm text-slate-600">Open: {demoMaintenanceRequests.filter((item) => item.status === "open").length}</p>
          <p className="mt-1 text-sm text-slate-600">In progress: {demoMaintenanceRequests.filter((item) => item.status === "in_progress").length}</p>
        </section>
      </div>
    </div>
  );
}
