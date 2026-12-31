import { useState } from "react";
import { Check, X, ShieldCheck } from "lucide-react";
import ProcurementPageHeader from "../components/ProcurementPageHeader";
import ProcurementStatusBadge from "../components/ProcurementStatusBadge";
import { demoRequisitions } from "../procurement.data";
import { formatProcurementKES } from "../procurement.utils";

export default function RequisitionApprovalsPage() {
  const [records, setRecords] = useState(demoRequisitions);

  function updateStatus(id: string, status: "approved" | "rejected") {
    setRecords((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item,
      ),
    );
  }

  const pending = records.filter((item) => item.status === "pending");

  return (
    <div>
      <ProcurementPageHeader
        title="Requisition approvals"
        description="Review pending departmental purchasing requests and demonstrate approval decisions."
      />

      <div className="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-indigo-600" size={25} />
          <div>
            <p className="font-bold text-indigo-950">Approval queue</p>
            <p className="text-sm text-indigo-700">
              {pending.length} requisitions currently awaiting review.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {pending.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-indigo-600">{item.id}</p>
                <h2 className="mt-1 font-bold text-slate-900">{item.title}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {item.department} · Requested by {item.requestedBy}
                </p>
              </div>
              <ProcurementStatusBadge status={item.status} />
            </div>

            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <p><span className="text-slate-500">Items:</span> <strong>{item.items}</strong></p>
              <p><span className="text-slate-500">Estimated:</span> <strong>{formatProcurementKES(item.estimatedAmount)}</strong></p>
              <p><span className="text-slate-500">Required by:</span> <strong>{item.requiredBy}</strong></p>
            </div>

            <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
              {item.justification}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() => updateStatus(item.id, "approved")}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Check size={16} /> Demo approve
              </button>
              <button
                onClick={() => updateStatus(item.id, "rejected")}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-700"
              >
                <X size={16} /> Demo reject
              </button>
            </div>
          </article>
        ))}

        {!pending.length && (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No pending requisitions in this sample queue.
          </div>
        )}
      </div>
      <p className="mt-4 text-xs text-slate-400">
        Approval changes exist only in this page's local state and are not official decisions.
      </p>
    </div>
  );
}
