import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import { SECURITY_EMERGENCY_NOTICE } from "../security.constants";

export default function StudentIncidentReportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "Safety concern",
    location: "",
    severity: "medium",
    description: "",
    contact: "",
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setForm({
      title: "",
      category: "Safety concern",
      location: "",
      severity: "medium",
      description: "",
      contact: "",
    });
  }

  return (
    <div>
      <SecuritySectionHeader
        title="Report a Security Incident"
        description="Submit a sample campus safety or security report."
      />

      <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4">
        <div className="flex items-start gap-2 text-red-800">
          <AlertTriangle size={19} />
          <p className="text-sm leading-6">{SECURITY_EMERGENCY_NOTICE}</p>
        </div>
      </div>

      {submitted && (
        <div className="mb-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
          <CheckCircle2 size={18} /> Demo report submitted locally. No security team has been notified.
        </div>
      )}

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-5 rounded-2xl border bg-white p-6">
        <label className="block text-sm font-medium text-slate-700">
          Incident title
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3" placeholder="Briefly describe the incident" />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Incident category
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3">
              <option>Safety concern</option>
              <option>Unauthorized access</option>
              <option>Theft or missing property</option>
              <option>Harassment or misconduct</option>
              <option>Facilities security</option>
              <option>Other</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Severity
            <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </label>
        </div>

        <label className="block text-sm font-medium text-slate-700">
          Location
          <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3" placeholder="Where did this happen?" />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Description
          <textarea required rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3" placeholder="Describe what happened, including relevant details." />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Contact information (optional)
          <input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3" placeholder="Phone or email" />
        </label>

        <button type="submit" className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800">
          Submit demonstration report
        </button>
      </form>
    </div>
  );
}
