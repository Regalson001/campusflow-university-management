import { useState } from "react";
import { HandCoins, Send } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import WelfareStatusBadge from "../components/WelfareStatusBadge";
import { demoFinancialAid } from "../welfare.data";
import { createReference, formatWelfareCurrency, formatWelfareDate } from "../welfare.utils";
import type { FinancialAidRequest } from "../welfare.types";

export default function FinancialAidSupportPage() {
  const [requests, setRequests] = useState(
    demoFinancialAid.filter(
      (item) => item.studentNumber === "STU/2026/001",
    ),
  );
  const [aidType, setAidType] = useState("Emergency student assistance");
  const [amount, setAmount] = useState("10000");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const request: FinancialAidRequest = {
      id: createReference("AID"),
      studentName: "Alex Student",
      studentNumber: "STU/2026/001",
      aidType,
      requestedAmount: Number(amount),
      reason: reason.trim(),
      submittedAt: new Date().toISOString().slice(0, 10),
      status: "submitted",
    };

    setRequests((current) => [request, ...current]);
    setReason("");
    setMessage("Your demonstration application has been added. No financial assistance has been approved or paid.");
  }

  return (
    <div>
      <WelfarePageHeader
        title="Financial aid and student assistance"
        description="Explore financial support programmes and submit an application for institutional assessment."
      />

      <div className="mb-6 rounded-2xl bg-indigo-50 p-5">
        <div className="flex items-start gap-3">
          <HandCoins className="mt-1 text-indigo-700" size={25} />
          <div>
            <h2 className="font-bold text-indigo-950">Student financial assistance</h2>
            <p className="mt-1 text-sm leading-6 text-indigo-900">
              Applications are subject to institutional eligibility rules,
              verification, available funding and formal approval.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">Create assistance application</h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Assistance category
            <select value={aidType} onChange={(e) => setAidType(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
              <option>Emergency student assistance</option>
              <option>Education support</option>
              <option>Accommodation assistance</option>
              <option>Meals and basic needs support</option>
              <option>Other institutional assistance</option>
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700">
            Requested amount (KES)
            <input
              required
              type="number"
              min="1"
              max="1000000"
              step="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
            />
          </label>

          <label className="text-sm font-medium text-slate-700 sm:col-span-2">
            Reason for application
            <textarea
              required
              minLength={10}
              maxLength={1000}
              rows={4}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
              placeholder="Explain the education-related support you are requesting."
            />
          </label>
        </div>

        <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white">
          <Send size={16} /> Submit application
        </button>

        {message && <p role="status" className="mt-3 text-sm text-emerald-700">{message}</p>}
      </form>

      <section className="mt-7">
        <h2 className="mb-4 text-lg font-bold text-slate-900">My applications</h2>
        <div className="space-y-3">
          {requests.map((request) => (
            <article key={request.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900">{request.aidType}</h3>
                  <p className="mt-1 text-xs text-slate-500">{formatWelfareDate(request.submittedAt)}</p>
                </div>
                <WelfareStatusBadge status={request.status} />
              </div>
              <p className="mt-4 text-lg font-bold text-slate-900">{formatWelfareCurrency(request.requestedAmount)}</p>
              <p className="mt-2 text-sm text-slate-600">{request.reason}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
