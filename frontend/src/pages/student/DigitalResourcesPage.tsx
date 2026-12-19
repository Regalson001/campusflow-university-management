import { useMemo, useState } from "react";
import { digitalResources } from "../library.data";
import DigitalResourceCard from "../components/DigitalResourceCard";
import LibrarySectionHeader from "../components/LibrarySectionHeader";

export default function DigitalResourcesPage() {
  const [type, setType] = useState("all");

  const filtered = useMemo(
    () => digitalResources.filter((item) => type === "all" || item.type === type),
    [type],
  );

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <LibrarySectionHeader
        title="Digital resources"
        description="Access online learning resources, journals, databases and guides."
      />

      <select
        value={type}
        onChange={(event) => setType(event.target.value)}
        className="w-full max-w-xs rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
      >
        <option value="all">All resource types</option>
        <option value="ebook">E-books</option>
        <option value="journal">Journals</option>
        <option value="database">Databases</option>
        <option value="video">Videos</option>
        <option value="guide">Guides</option>
      </select>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((resource) => <DigitalResourceCard key={resource.id} resource={resource} />)}
      </div>
      <p className="text-xs text-slate-500">
        The external URLs in this demonstration are placeholders. Replace them with institution-approved resource providers.
      </p>
    </main>
  );
}
