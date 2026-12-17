import { useMemo, useState } from "react";
import { alumni } from "../student-lifecycle.data";

export default function AlumniDirectoryPage() {
  const [search, setSearch] = useState("");
  const filtered = useMemo(
    () => alumni.filter((person) =>
      `${person.name} ${person.programme} ${person.organisation}`.toLowerCase().includes(search.toLowerCase()),
    ),
    [search],
  );

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Alumni directory</h1>
        <p className="mt-1 text-sm text-slate-500">Explore sample graduate profiles and career information.</p>
      </header>

      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search alumni, programme or organisation..."
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((person) => (
          <article key={person.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 font-bold text-indigo-700">
              {person.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
            </div>
            <h2 className="mt-4 font-bold text-slate-900">{person.name}</h2>
            <p className="mt-1 text-sm text-indigo-700">{person.currentRole}</p>
            <p className="mt-1 text-sm text-slate-500">{person.organisation}</p>
            <div className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
              <p>{person.programme}</p>
              <p className="mt-1">Graduation year: {person.graduationYear}</p>
              <p className="mt-1">{person.admissionNumber}</p>
              <p className="mt-2 break-all">{person.email}</p>
            </div>
          </article>
        ))}
      </div>
      {!filtered.length && <p className="text-sm text-slate-500">No alumni records match your search.</p>}
    </main>
  );
}
