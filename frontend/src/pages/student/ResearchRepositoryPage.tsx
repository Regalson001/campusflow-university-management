import { useMemo, useState } from "react";
import { Search, FileText } from "lucide-react";
import { researchItems } from "../library.data";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function ResearchRepositoryPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");

  const filtered = useMemo(
    () =>
      researchItems.filter((item) => {
        const term = search.toLowerCase();
        const matchesText = `${item.title} ${item.author} ${item.keywords.join(" ")}`
          .toLowerCase()
          .includes(term);
        return matchesText && (department === "all" || item.department === department);
      }),
    [search, department],
  );

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="Research repository"
        description="Explore sample theses, dissertations, student projects and publications."
      />

      <div className="grid gap-3 md:grid-cols-[1fr_250px]">
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4">
          <Search size={18} className="text-slate-400" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search research records..." className="w-full py-3 text-sm outline-none" />
        </div>
        <select value={department} onChange={(event) => setDepartment(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm">
          <option value="all">All departments</option>
          <option>School of Computing</option>
          <option>School of Business</option>
          <option>School of Engineering</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex gap-4">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 sm:flex">
                <FileText />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase text-indigo-600">{item.type} · {item.year}</p>
                <h2 className="mt-1 font-bold text-slate-900">{item.title}</h2>
                <p className="mt-1 text-sm text-slate-500">{item.author} · {item.department}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.abstract}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.keywords.map((word) => <span key={word} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{word}</span>)}
                </div>
              </div>
            </div>
          </article>
        ))}
        {!filtered.length && <p className="py-8 text-center text-sm text-slate-500">No research records found.</p>}
      </div>
    </main>
  );
}
