import { useState } from "react";
import { Eye, LockKeyhole, Search } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import WelfareStatusBadge from "../components/WelfareStatusBadge";
import { demoAppointments } from "../welfare.data";

export default function CounsellingCaseManagementPage() {
  const [search, setSearch] = useState("");

  const cases = demoAppointments.filter(
    (item) => item.appointmentType === "counselling",
  );

  const filtered = cases.filter((item) =>
    `${item.reference} ${item.studentNumber} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div>
      <WelfarePageHeader
        title="Counselling case administration"
        description="Review appointment administration metadata without exposing private counselling notes."
        eyebrow="AUTHORIZED COUNSELLING STAFF"
      />

      <div className="mb-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <LockKeyhole className="mt-1 shrink-0 text-amber-700" />
        <p className="text-sm leading-6 text-amber-900">
          This sample view contains appointment metadata only. Real counselling
          case notes must be held in a separate restricted system accessible
          only to authorized practitioners.
        </p>
      </div>

      <div className="relative mb-5">
        <Search size={17} className="absolute left-3 top-3 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search reference, student number or status..."
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Reference</th>
              <th className="px-5 py-4">Student number</th>
              <th className="px-5 py-4">Appointment date</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Access</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((item) => (
              <tr key={item.id}>
                <td className="px-5 py-4 font-semibold text-slate-800">{item.reference}</td>
                <td className="px-5 py-4 text-slate-600">{item.studentNumber}</td>
                <td className="px-5 py-4 text-slate-600">{item.appointmentDate}</td>
                <td className="px-5 py-4"><WelfareStatusBadge status={item.status} /></td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <Eye size={14} /> Metadata only
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
