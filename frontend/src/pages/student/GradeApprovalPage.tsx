import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import type { AssessmentRecord } from "../examination.types";
import { demoAssessmentRecords } from "../examination.data";
import GradeBadge from "../components/GradeBadge";

export default function GradeApprovalPage() {
  const [records, setRecords] = useState<AssessmentRecord[]>(
    demoAssessmentRecords,
  );

  const [message, setMessage] = useState("");

  const pending = useMemo(
    () =>
      records.filter(
        (record) =>
          record.status === "submitted" ||
          record.status === "draft",
      ),
    [records],
  );

  const updateStatus = (
    id: string,
    status: "approved" | "draft",
  ) => {
    setRecords((current) =>
      current.map((record) =>
        record.id === id ? { ...record, status } : record,
      ),
    );

    setMessage(
      status === "approved"
        ? "Record approved in the demonstration."
        : "Record returned to draft in the demonstration.",
    );
  };

  const approveAll = () => {
    setRecords((current) =>
      current.map((record) =>
        record.status === "submitted"
          ? { ...record, status: "approved" }
          : record,
      ),
    );

    setMessage("Submitted records marked approved in the demonstration.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            Examination administration
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Grade Approval
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review submitted grade records before publication.
          </p>
        </div>

        <button
          type="button"
          onClick={approveAll}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <CheckCircle2 size={16} />
          Approve submitted
        </button>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        Grade approval in this module is simulated. Real approval must
        enforce authorised examination-office permissions and retain
        an audit trail.
      </div>

      {message && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
          {message}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-indigo-600" />
            <h2 className="font-semibold text-slate-900">
              Pending grade review
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {pending.length} draft or submitted record(s)
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Student</th>
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Score</th>
                <th className="px-5 py-3">Grade</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {pending.map((record) => (
                <tr key={record.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">
                      {record.studentName}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {record.studentId}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    {record.courseCode}
                  </td>
                  <td className="px-5 py-4 font-semibold">
                    {record.totalScore}%
                  </td>
                  <td className="px-5 py-4">
                    <GradeBadge grade={record.grade} />
                  </td>
                  <td className="px-5 py-4 capitalize">
                    {record.status}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(record.id, "approved")
                        }
                        className="rounded-lg bg-emerald-50 p-2 text-emerald-700 hover:bg-emerald-100"
                        title="Approve"
                        aria-label={`Approve ${record.studentName}`}
                      >
                        <CheckCircle2 size={17} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(record.id, "draft")
                        }
                        className="rounded-lg bg-red-50 p-2 text-red-700 hover:bg-red-100"
                        title="Return to draft"
                        aria-label={`Return ${record.studentName} to draft`}
                      >
                        <XCircle size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!pending.length && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-slate-500">
                    No pending grades to review.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
