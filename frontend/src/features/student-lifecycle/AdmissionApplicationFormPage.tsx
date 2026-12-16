import { useState } from "react";
import { programmes } from "../student-lifecycle.data";
import { INTAKES } from "../student-lifecycle.constants";

export default function AdmissionApplicationFormPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    nationalId: "",
    programmeId: programmes[0]?.id ?? "",
    intake: INTAKES[0],
  });

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 sm:p-8">
      <header>
        <p className="text-sm font-semibold text-indigo-600">APPLY TO CAMPUSFLOW</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Admission application</h1>
        <p className="mt-1 text-sm text-slate-500">
          Complete the applicant details below.
        </p>
      </header>

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <h2 className="font-bold text-emerald-800">Application captured</h2>
          <p className="mt-2 text-sm text-emerald-700">
            This demonstration has captured your form state. No application has
            been submitted to a university server.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white"
          >
            Edit application
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-5 sm:grid-cols-2">
            {([
              ["firstName", "First name", "text"],
              ["lastName", "Last name", "text"],
              ["email", "Email address", "email"],
              ["phone", "Phone number", "tel"],
              ["nationalId", "National ID / Passport", "text"],
            ] as const).map(([field, label, type]) => (
              <label key={field} className="block">
                <span className="text-sm font-semibold text-slate-700">{label}</span>
                <input
                  required
                  type={type}
                  value={form[field]}
                  onChange={(event) => update(field, event.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
              </label>
            ))}

            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Programme</span>
              <select
                value={form.programmeId}
                onChange={(event) => update("programmeId", event.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              >
                {programmes.map((programme) => (
                  <option key={programme.id} value={programme.id}>{programme.name}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Intake</span>
              <select
                value={form.intake}
                onChange={(event) => update("intake", event.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              >
                {INTAKES.map((intake) => <option key={intake}>{intake}</option>)}
              </select>
            </label>
          </div>

          <button className="mt-7 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
            Review application
          </button>
        </form>
      )}
    </main>
  );
}
