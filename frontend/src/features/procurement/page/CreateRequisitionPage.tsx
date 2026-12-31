import { useState } from "react";
import type { FormEvent } from "react";
import { Send, ClipboardList } from "lucide-react";
import ProcurementPageHeader from "../components/ProcurementPageHeader";
import {
  PROCUREMENT_CATEGORIES,
  PROCUREMENT_DEPARTMENTS,
} from "../procurement.constants";

export default function CreateRequisitionPage() {
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [category, setCategory] = useState(PROCUREMENT_CATEGORIES[0]);
  const [quantity, setQuantity] = useState("1");
  const [estimatedAmount, setEstimatedAmount] = useState("");
  const [requiredBy, setRequiredBy] = useState("");
  const [justification, setJustification] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Demo validation only; no requisition is saved to a server.
    setSubmitted(true);
  }

  return (
    <div>
      <ProcurementPageHeader
        title="Create purchase requisition"
        description="Prepare a departmental request for goods or services."
      />

      {submitted ? (
        <div className="max-w-2xl rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <ClipboardList className="text-emerald-700" size={28} />
          <h2 className="mt-3 text-lg font-bold text-emerald-950">
            Requisition form validated
          </h2>
          <p className="mt-2 text-sm text-emerald-800">
            Your sample requisition has been validated locally. It has not been
            saved or sent for approval.
          </p>
          <div className="mt-4 space-y-1 text-sm text-emerald-900">
            <p><strong>Title:</strong> {title}</p>
            <p><strong>Department:</strong> {department}</p>
            <p><strong>Category:</strong> {category}</p>
            <p><strong>Quantity:</strong> {quantity}</p>
          </div>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Edit requisition
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-3xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <div>
            <label className="mb-2 block text-sm font-semibold">Request title</label>
            <input
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter the requested goods or service"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold">Department</label>
              <select
                required
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                <option value="">Select department</option>
                {PROCUREMENT_DEPARTMENTS.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Category</label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                {PROCUREMENT_CATEGORIES.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Quantity</label>
              <input
                type="number"
                min="1"
                required
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Estimated amount (KES)</label>
              <input
                type="number"
                min="1"
                required
                value={estimatedAmount}
                onChange={(event) => setEstimatedAmount(event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold">Required by</label>
              <input
                type="date"
                required
                value={requiredBy}
                onChange={(event) => setRequiredBy(event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Business justification</label>
            <textarea
              required
              rows={5}
              value={justification}
              onChange={(event) => setJustification(event.target.value)}
              placeholder="Explain the need for this procurement..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Send size={16} /> Validate requisition
          </button>
        </form>
      )}
    </div>
  );
}
