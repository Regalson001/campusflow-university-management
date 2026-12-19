import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import HostelCard from "../components/HostelCard";
import { hostels } from "../accommodation.data";
import { filterHostels } from "../accommodation.utils";

export default function HostelDirectoryPage() {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("all");

  const filtered = useMemo(
    () => filterHostels(hostels, search, gender),
    [search, gender],
  );

  return (
    <div>
      <AccommodationSectionHeader title="Hostel Directory" description="Discover available student residences, facilities and accommodation rates." />

      <div className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[1fr_190px]">
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-3">
          <Search size={18} className="text-slate-400" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search hostels or locations..." className="w-full bg-transparent py-3 text-sm outline-none" />
        </div>
        <select value={gender} onChange={(event) => setGender(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500">
          <option value="all">All residences</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="mixed">Mixed</option>
        </select>
      </div>

      <p className="mb-4 text-sm text-slate-500">{filtered.length} residences found</p>
      <div className="grid gap-5 lg:grid-cols-2">
        {filtered.map((hostel) => <HostelCard key={hostel.id} hostel={hostel} />)}
      </div>
      {filtered.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">No residences match your search.</p>}
    </div>
  );
}
