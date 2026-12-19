import type { VisitorLog } from "../accommodation.types";

export default function VisitorLogTable({
  visitors,
}: {
  visitors: VisitorLog[];
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
          <tr>
            <th className="px-5 py-4">Visitor</th>
            <th className="px-5 py-4">Resident</th>
            <th className="px-5 py-4">Purpose</th>
            <th className="px-5 py-4">Time in</th>
            <th className="px-5 py-4">Time out</th>
            <th className="px-5 py-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {visitors.map((visitor) => (
            <tr key={visitor.id}>
              <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-900">{visitor.visitorName}</td>
              <td className="whitespace-nowrap px-5 py-4 text-slate-600">{visitor.studentName}</td>
              <td className="px-5 py-4 text-slate-600">{visitor.purpose}</td>
              <td className="px-5 py-4 text-slate-600">{visitor.timeIn}</td>
              <td className="px-5 py-4 text-slate-600">{visitor.timeOut ?? "—"}</td>
              <td className="px-5 py-4">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${visitor.status === "checked_in" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                  {visitor.status.replace("_", " ")}
                </span>
              </td>
            </tr>
          ))}
          {visitors.length === 0 && (
            <tr><td colSpan={6} className="px-5 py-8 text-center text-slate-500">No visitor records found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
