import { useState } from "react";
import type {
  AdmissionApplication,
  ApplicationStatus,
} from "../student-lifecycle.types";
import { programmes } from "../student-lifecycle.data";
import { getProgrammeName } from "../student-lifecycle.utils";
import ApplicationStatusBadge from "./ApplicationStatusBadge";

export default function ApplicationReviewPanel({
  application,
  onUpdate,
}: {
  application: AdmissionApplication;
  onUpdate: (id: string, status: ApplicationStatus, notes: string) => void;
}) {
  const [status, setStatus] = useState<ApplicationStatus>(application.status);
  const [notes, setNotes] = useState(application.reviewerNotes ?? "");

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase text-indigo-600">
            {application.reference}
          </p>
          <h2 className="mt-2 text-xl font-bold text-slate-900">
            {application.firstName} {application.lastName}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{application.email}</p>
        </div>
        <ApplicationStatusBadge status={application.status} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs text-slate-500">Phone number</p>
          <p className="mt-1 text-sm font-medium">{application.phone}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">National ID</p>
          <p className="mt-1 text-sm font-medium">{application.nationalId}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Programme applied for</p>
          <p className="mt-1 text-sm font-medium">
            {getProgrammeName(application.programmeId, programmes)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Intake</p>
          <p className="mt-1 text-sm font-medium">{application.intake}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Admission points</p>
          <p className="mt-1 text-sm font-medium">{application.points}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Documents</p>
          <p className="mt-1 text-sm font-medium">
            {application.documentsComplete ? "Marked complete" : "Incomplete"}
          </p>
        </div>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <label className="block text-sm font-semibold text-slate-700">
          Review decision
        </label>
        <select
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as ApplicationStatus)
          }
          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
        >
          <option value="submitted">Submitted</option>
          <option value="under_review">Under review</option>
          <option value="documents_required">Documents required</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
          <option value="waitlisted">Waitlisted</option>
        </select>

        <label className="mt-4 block text-sm font-semibold text-slate-700">
          Reviewer notes
        </label>
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          rows={4}
          className="mt-2 w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-indigo-500"
          placeholder="Record the reason for your decision..."
        />

        <button
          onClick={() => onUpdate(application.id, status, notes)}
          className="mt-4 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Save review decision
        </button>
      </div>
    </section>
  );
}
