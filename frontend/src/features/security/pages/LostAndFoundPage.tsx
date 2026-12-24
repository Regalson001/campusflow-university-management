import { Search, PackageCheck } from "lucide-react";
import { useState } from "react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import { demoLostFoundItems } from "../security.data";

export default function LostAndFoundPage() {
  const [search, setSearch] = useState("");

  const items = demoLostFoundItems.filter((item) =>
    `${item.title} ${item.category} ${item.locationFound}`.toLowerCase().includes(search.toLowerCase()),
  );

  const statusStyles = {
    unclaimed: "bg-amber-50 text-amber-700",
    claimed: "bg-emerald-50 text-emerald-700",
    stored: "bg-blue-50 text-blue-700",
  };

  return (
    <div>
      <SecuritySectionHeader
        title="Campus Lost and Found"
        description="Review demonstration records of items reported missing or handed in."
      />

      <div className="mb-6 flex items-center gap-2 rounded-xl border bg-white px-3">
        <Search size={18} className="text-slate-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full py-3 text-sm outline-none" placeholder="Search item, category or location..." />
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article key={item.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700"><PackageCheck size={22} /></div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[item.status]}`}>{item.status}</span>
            </div>
            <h2 className="mt-4 font-bold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
            <div className="mt-4 space-y-1 border-t pt-4 text-xs text-slate-500">
              <p>Category: {item.category}</p>
              <p>Location: {item.locationFound}</p>
              <p>Reported: {item.reportedAt}</p>
            </div>
          </article>
        ))}
      </div>

      {!items.length && <p className="rounded-xl border border-dashed p-8 text-center text-sm text-slate-500">No matching records.</p>}
    </div>
  );
}
