import { useState } from "react";
import type { AdmissionApplication } from "../student-lifecycle.types";
import { programmes } from "../student-lifecycle.data";
import { formatLifecycleDate, getProgrammeName } from "../student-lifecycle.utils";
import ApplicationStatusBadge from "./ApplicationStatusBadge";

interface Props {
  records: AdmissionApplication[];
  onReview?: (record: AdmissionApplication) => void;
}

export default function AdmissionApplicationTable({
  records,
  onReview,
}: Props) {
  const [search, setSearch] = useState("");

  const filtered = records.filter((record) =>
    `${record.firstName} ${record.lastName} ${record.reference}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 p-4">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search applicant or reference..."
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 md:max-w-sm"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Applicant</th>
              <th className="px-5 py-4">Reference</th>
              <th className="px-5 py-4">Programme</th>
              <th className="px-5 py-4">Submitted</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((record) => (
              <tr key={record.id} className="hover:bg-slate-50">
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-900">
                    {record.firstName} {record.lastName}
                  </p>
                  <p className="text-xs text-slate-500">{record.email}</p>
                </td>
                <td className="px-5 py-4 font-medium text-slate-600">
                  {record.reference}
                </td>
                <td className="max-w-56 px-5 py-4 text-slate-600">
                  {getProgrammeName(record.programmeId, programmes)}
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {formatLifecycleDate(record.submittedAt)}
                </td>
                <td className="px-5 py-4">
                  <ApplicationStatusBadge status={record.status} />
                </td>
                <td className="px-5 py-4">
                  <button
                    onClick={() => onReview?.(record)}
                    className="font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    Review
                  </button>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
