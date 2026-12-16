import { useState } from "react";
import { applications as initialApplications } from "../student-lifecycle.data";
import type { ApplicationStatus } from "../student-lifecycle.types";
import ApplicationReviewPanel from "../components/ApplicationReviewPanel";

export default function ApplicationReviewPage() {
  const [records, setRecords] = useState(initialApplications);
  const [selectedId, setSelectedId] = useState(records[0]?.id ?? "");
  const selected = records.find((record) => record.id === selectedId);

  function updateApplication(id: string, status: ApplicationStatus, notes: string) {
    setRecords((current) =>
      current.map((record) =>
        record.id === id ? { ...record, status, reviewerNotes: notes } : record,
      ),
    );
  }

  return (
    <main className="space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Application review</h1>
        <p className="mt-1 text-sm text-slate-500">Review applicant details and record a decision.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-2">
          {records.map((record) => (
            <button
              key={record.id}
              onClick={() => setSelectedId(record.id)}
              className={`w-full rounded-xl border p-4 text-left ${
                selectedId === record.id
                  ? "border-indigo-300 bg-indigo-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <p className="font-semibold text-slate-900">{record.firstName} {record.lastName}</p>
              <p className="mt-1 text-xs text-slate-500">{record.reference}</p>
            </button>
          ))}
        </aside>

        {selected ? (
          <ApplicationReviewPanel application={selected} onUpdate={updateApplication} />
        ) : (
          <p className="text-slate-500">Select an application to review.</p>
        )}
      </div>
    </main>
  );
}
