import { useState } from "react";
import { Accessibility, Send } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import WelfareStatusBadge from "../components/WelfareStatusBadge";
import { demoAccessibilityRequests } from "../welfare.data";
import { createReference, formatWelfareDate } from "../welfare.utils";
import type { AccessibilityRequest } from "../welfare.types";

export default function AccessibilityRequestsPage() {
  const [requests, setRequests] = useState(
    demoAccessibilityRequests.filter(
      (item) => item.studentNumber === "STU/2026/001",
    ),
  );
  const [supportType, setSupportType] = useState("Accessible learning materials");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const request: AccessibilityRequest = {
      id: createReference("ACC"),
      studentName: "Alex Student",
      studentNumber: "STU/2026/001",
      supportType,
      description: description.trim(),
      requestedAt: new Date().toISOString().slice(0, 10),
      status: "submitted",
    };

    setRequests((current) => [request, ...current]);
    setDescription("");
    setMessage("Your local accessibility request has been created. It has not been sent to the institution.");
  }

  return (
    <div>
      <WelfarePageHeader
        title="Accessibility support request"
        description="Tell the student support team what campus or learning arrangements you would like reviewed."
      />

      <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <Accessibility className="text-indigo-600" />
          <h2 className="font-bold text-slate-900">Request an arrangement</h2>
        </div>

        <label className="mt-5 block text-sm font-medium text-slate-700">
          Type of support
          <select
            value={supportType}
            onChange={(e) => setSupportType(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
          >
            <option>Accessible learning materials</option>
            <option>Classroom accessibility</option>
            <option>Examination arrangements</option>
            <option>Assistive technology</option>
            <option>Campus mobility arrangements</option>
            <option>Other accessibility support</option>
          </select>
        </label>

        <label className="mt-4 block text-sm font-medium text-slate-700">
          Describe the arrangement you are requesting
          <textarea
            required
            minLength={10}
            maxLength={1000}
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the support or adjustment you would like the institution to consider."
            className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
          />
        </label>

        <p className="mt-3 text-xs leading-5 text-slate-500">
          Avoid entering unnecessary medical details in this demo form. Supporting
          documentation, where required, should be submitted through an approved
          confidential process.
        </p>

        <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white">
          <Send size={16} /> Submit request
        </button>

        {message && <p role="status" className="mt-3 text-sm text-emerald-700">{message}</p>}
      </form>

      <section className="mt-7">
        <h2 className="mb-4 text-lg font-bold text-slate-900">Request history</h2>
        <div className="space-y-3">
          {requests.map((request) => (
            <article key={request.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5">
              <div>
                <h3 className="font-semibold text-slate-800">{request.supportType}</h3>
                <p className="mt-1 text-xs text-slate-500">{formatWelfareDate(request.requestedAt)}</p>
              </div>
              <WelfareStatusBadge status={request.status} />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
