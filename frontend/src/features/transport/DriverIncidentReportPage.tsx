import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import TransportSectionHeader from "../components/TransportSectionHeader";

export default function DriverIncidentReportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: "",
    severity: "medium",
    vehicle: "",
    description: "",
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setForm({ title: "", severity: "medium", vehicle: "", description: "" });
  }

  return (
    <div>
      <TransportSectionHeader title="Report a Transport Incident" description="Submit a demonstration incident report for the transport team." />
      {submitted && (
        <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <CheckCircle2 size={18} /> Demo report submitted locally. It has not been sent to the transport office.
        </div>
      )}
      <form onSubmit={handleSubmit} className="max-w-3xl space-y-5 rounded-2xl border bg-white p-6">
        <div className="flex items-center gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          <AlertTriangle size={20} /> For immediate danger, use the institution's emergency procedures instead of this demo form.
        </div>
        <label className="block text-sm font-medium text-slate-700">
          Incident title
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-blue-500" placeholder="Briefly describe the incident" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Severity
            <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Vehicle registration
            <input value={form.vehicle} onChange={(e) => setForm({ ...form, vehicle: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" placeholder="e.g. KDA 123A" />
          </label>
        </div>
        <label className="block text-sm font-medium text-slate-700">
          Incident description
          <textarea required rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-blue-500" placeholder="Provide the relevant details..." />
        </label>
        <button type="submit" className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800">Submit demo report</button>
      </form>
    </div>
  );
}
