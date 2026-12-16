import { useState } from "react";
import { applications } from "../student-lifecycle.data";
import ApplicationStatusBadge from "../components/ApplicationStatusBadge";

export default function AdmissionStatusPage() {
  const [reference, setReference] = useState("CF-ADM-2027-001");
  const [searched, setSearched] = useState(false);
  const result = applications.find(
    (application) => application.reference.toLowerCase() === reference.trim().toLowerCase(),
  );

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Check application status</h1>
        <p className="mt-1 text-sm text-slate-500">Enter your application reference.</p>
      </header>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSearched(true);
        }}
        className="rounded-2xl border border-slate-200 bg-white p-6"
      >
        <label className="text-sm font-semibold text-slate-700">Application reference</label>
        <input
          required
          value={reference}
          onChange={(event) => setReference(event.target.value)}
          placeholder="CF-ADM-2027-001"
          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
        />
        <button className="mt-4 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">
          Check status
        </button>
      </form>

      {searched && (
        result ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs text-slate-500">Applicant</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              {result.firstName} {result.lastName}
            </h2>
            <div className="mt-4"><ApplicationStatusBadge status={result.status} /></div>
            <p className="mt-4 text-sm text-slate-600">
              Intake: {result.intake}
            </p>
          </section>
        ) : (
          <p className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
            No matching demonstration application was found.
          </p>
        )
      )}
    </main>
  );
}
