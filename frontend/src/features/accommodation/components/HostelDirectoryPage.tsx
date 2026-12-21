import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { demoHostels } from "../accommodation.data";
import HostelCard from "../components/HostelCard";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function HostelDirectoryPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const hostels = useMemo(
    () =>
      demoHostels.filter((hostel) => {
        const matchesSearch = `${hostel.name} ${hostel.location}`.toLowerCase().includes(search.toLowerCase());
        return matchesSearch && (status === "all" || hostel.status === status);
      }),
    [search, status],
  );

  return (
    <div>
      <AccommodationSectionHeader title="Hostel directory" description="Explore campus residences, locations and capacity." />

      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_200px]">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search hostels or campus location..." className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500" />
        </div>
        <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm">
          <option value="all">All statuses</option>
          <option value="open">Open</option>
          <option value="maintenance">Maintenance</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {hostels.length ? (
        <div className="grid gap-4 lg:grid-cols-2">{hostels.map((hostel) => <HostelCard key={hostel.id} hostel={hostel} />)}</div>
      ) : (
        <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">No hostels match your search.</p>
      )}
    </div>
  );
}
