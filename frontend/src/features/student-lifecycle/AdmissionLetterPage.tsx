import { useState } from "react";
import { applications } from "../student-lifecycle.data";
import AdmissionLetterPreview from "../components/AdmissionLetterPreview";

export default function AdmissionLetterPage() {
  const [selectedId, setSelectedId] = useState(
    applications.find((item) => item.status === "accepted")?.id ?? "",
  );
  const accepted = applications.filter((item) => item.status === "accepted");
  const selected = accepted.find((item) => item.id === selectedId);

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Admission letter preview</h1>
        <p className="mt-1 text-sm text-slate-500">Preview a sample offer letter for an accepted applicant.</p>
      </header>

      <select
        value={selectedId}
        onChange={(event) => setSelectedId(event.target.value)}
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
      >
        {accepted.map((item) => (
          <option key={item.id} value={item.id}>
            {item.firstName} {item.lastName} — {item.reference}
          </option>
        ))}
      </select>

      {selected ? (
        <AdmissionLetterPreview application={selected} />
      ) : (
        <p className="text-sm text-slate-500">No accepted applications are available in the sample data.</p>
      )}
    </main>
  );
}
