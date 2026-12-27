import { useState } from "react";
import { Plus, Send } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import SupportRequestCard from "../components/SupportRequestCard";
import WelfareEmptyState from "../components/WelfareEmptyState";
import { demoSupportRequests } from "../welfare.data";
import { WELFARE_CATEGORIES } from "../welfare.constants";
import { createReference } from "../welfare.utils";
import type {
  SupportPriority,
  WelfareSupportRequest,
} from "../welfare.types";

export default function StudentSupportRequestsPage() {
  const [requests, setRequests] = useState(
    demoSupportRequests.filter((r) => r.studentNumber === "STU/2026/001"),
  );
  const [showForm, setShowForm] = useState(false);
  const [category, setCategory] = useState(WELFARE_CATEGORIES[0]);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<SupportPriority>("normal");
  const [message, setMessage] = useState("");

  function submitRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newRequest: WelfareSupportRequest = {
      id: createReference("SUP"),
      reference: createReference("WEL"),
      studentName: "Alex Student",
      studentNumber: "STU/2026/001",
      category,
      subject: subject.trim(),
      description: description.trim(),
      priority,
      status: "submitted",
      submittedAt: new Date().toISOString().slice(0, 10),
    };

    setRequests((current) => [newRequest, ...current]);
    setSubject("");
    setDescription("");
    setPriority("normal");
    setShowForm(false);
    setMessage("Your sample support request has been added to this page.");
  }

  return (
    <div>
      <WelfarePageHeader
        title="My support requests"
        description="Submit a student welfare request and review the status of your existing requests."
        action={
          <button
            type="button"
            onClick={() => setShowForm((value) => !value)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Plus size={16} /> New request
          </button>
        }
      />

      {message && (
        <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
          {message} This has not been sent to university staff.
        </p>
      )}

      {showForm && (
        <form onSubmit={submitRequest} className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Create support request</h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Support category
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
              >
                {WELFARE_CATEGORIES.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium text-slate-700">
              Priority
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as SupportPriority)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
              >
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </label>

            <label className="text-sm font-medium text-slate-700 md:col-span-2">
              Subject
              <input
                required
                minLength={4}
                maxLength={100}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
                placeholder="Briefly describe what you need help with"
              />
            </label>

            <label className="text-sm font-medium text-slate-700 md:col-span-2">
              Description
              <textarea
                required
                minLength={10}
                maxLength={1000}
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
                placeholder="Provide information relevant to your request."
              />
            </label>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white">
              <Send size={16} /> Submit demo request
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {requests.map((request) => (
          <SupportRequestCard key={request.id} request={request} />
        ))}
        {!requests.length && (
          <WelfareEmptyState
            title="No support requests"
            description="Your submitted student support requests will appear here."
          />
        )}
      </div>
    </div>
  );
}
