import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Radio } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import { demoEmergencyAlerts } from "../security.data";
import type { EmergencyAlert } from "../security.types";

export default function EmergencyAlertManagementPage() {
  const [alerts, setAlerts] = useState<EmergencyAlert[]>(demoEmergencyAlerts);
  const [form, setForm] = useState({
    title: "",
    message: "",
    category: "security" as EmergencyAlert["category"],
    severity: "medium" as EmergencyAlert["severity"],
    affectedArea: "All campus zones",
  });
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const alert: EmergencyAlert = {
      id: `ALT-${Date.now()}`,
      ...form,
      issuedAt: new Date().toLocaleString("en-KE"),
      issuedBy: "Demo administrator",
      status: "draft",
    };

    setAlerts((current) => [alert, ...current]);
    setForm({
      title: "",
      message: "",
      category: "security",
      severity: "medium",
      affectedArea: "All campus zones",
    });
    setMessage("Demo alert saved as a local draft. No notification was sent.");
  }

  return (
    <div>
      <SecuritySectionHeader title="Emergency Alert Management" description="Prepare demonstration safety announcements for review." />

      <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4">
        <div className="flex items-start gap-3 text-red-800">
          <AlertTriangle size={20} />
          <p className="text-sm leading-6">This interface cannot dispatch emergency services or send real alerts. Production alerts need approved authorization, delivery integrations and a tested emergency response process.</p>
        </div>
      </div>

      {message && <div className="mb-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800"><CheckCircle2 size={18} />{message}</div>}

      <form onSubmit={submit} className="mb-8 max-w-3xl space-y-4 rounded-2xl border bg-white p-6">
        <h2 className="font-bold text-slate-900">Prepare an alert draft</h2>

        <label className="block text-sm font-medium">Alert title
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3" />
        </label>

        <label className="block text-sm font-medium">Message
          <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3" />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">Category
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as EmergencyAlert["category"] })} className="mt-2 w-full rounded-xl border px-3 py-3">
              <option value="security">Security</option>
              <option value="fire">Fire</option>
              <option value="medical">Medical</option>
              <option value="weather">Weather</option>
              <option value="general">General</option>
            </select>
          </label>
          <label className="block text-sm font-medium">Severity
            <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value as EmergencyAlert["severity"] })} className="mt-2 w-full rounded-xl border px-3 py-3">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </label>
        </div>

        <label className="block text-sm font-medium">Affected area
          <input required value={form.affectedArea} onChange={(e) => setForm({ ...form, affectedArea: e.target.value })} className="mt-2 w-full rounded-xl border px-3 py-3" />
        </label>

        <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white">
          <Radio size={16} /> Save alert draft
        </button>
      </form>

      <section>
        <h2 className="mb-4 font-bold text-slate-900">Alert register</h2>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <article key={alert.id} className="rounded-xl border bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-slate-900">{alert.title}</h3>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">{alert.status}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{alert.message}</p>
              <p className="mt-3 text-xs text-slate-400">{alert.category} · {alert.severity} · {alert.affectedArea}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
