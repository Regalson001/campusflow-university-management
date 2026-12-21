import { demoHostels } from "../accommodation.data";
import { getAvailableBeds, getOccupancyRate } from "../accommodation.utils";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import HostelStatusBadge from "../components/HostelStatusBadge";

export default function HostelOccupancyPage() {
  return (
    <div>
      <AccommodationSectionHeader title="Hostel occupancy" description="Monitor residential capacity and available spaces by hostel." />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr><th className="px-5 py-4">Hostel</th><th className="px-5 py-4">Capacity</th><th className="px-5 py-4">Occupied</th><th className="px-5 py-4">Available</th><th className="px-5 py-4">Occupancy</th><th className="px-5 py-4">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {demoHostels.map((hostel) => (
                <tr key={hostel.id}>
                  <td className="px-5 py-4"><p className="font-semibold">{hostel.name}</p><p className="text-xs text-slate-400">{hostel.location}</p></td>
                  <td className="px-5 py-4">{hostel.capacity}</td>
                  <td className="px-5 py-4">{hostel.occupied}</td>
                  <td className="px-5 py-4 font-semibold text-emerald-700">{getAvailableBeds(hostel)}</td>
                  <td className="px-5 py-4">{getOccupancyRate(hostel)}%</td>
                  <td className="px-5 py-4"><HostelStatusBadge status={hostel.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
