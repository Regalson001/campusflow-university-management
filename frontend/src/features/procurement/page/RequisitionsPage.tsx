import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import ProcurementPageHeader from "../components/ProcurementPageHeader";
import ProcurementStatusBadge from "../components/ProcurementStatusBadge";
import ProcurementEmptyState from "../components/ProcurementEmptyState";
import { demoRequisitions } from "../procurement.data";
import { formatProcurementKES, formatProcurementDate } from "../procurement.utils";

export default function RequisitionsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const records = useMemo(
    () =>
      demoRequisitions.filter((item) => {
        const matchesSearch =
          `${item.id} ${item.title} ${item.department}`
            .toLowerCase()
            .includes(search.toLowerCase());

        return matchesSearch && (status === "all" || item.status === status);
      }),
    [search, status],
  );

  return (
    <div>
      <ProcurementPageHeader
        title="Purchase requisitions"
        description="Review departmental procurement requests, estimated expenditure and approval progress."
        action={
          <Link
            to="/admin/procurement/requisitions/create"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Plus size={16} /> New requisition
          </Link>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_200px]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search requisitions..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm"
          />
        </div>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        >
          <option value="all">All statuses</option>
          <option value="draft">Draft</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {records.length ? (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {["Reference", "Request", "Department", "Requested by", "Required by", "Estimated value", "Status"].map((item) => (
                  <th key={item} className="px-4 py-4 font-semibold">{item}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-4 font-semibold">{item.id}</td>
                  <td className="px-4 py-4">{item.title}</td>
                  <td className="px-4 py-4">{item.department}</td>
                  <td className="px-4 py-4">{item.requestedBy}</td>
                  <td className="px-4 py-4">{formatProcurementDate(item.requiredBy)}</td>
                  <td className="px-4 py-4 font-semibold">{formatProcurementKES(item.estimatedAmount)}</td>
                  <td className="px-4 py-4"><ProcurementStatusBadge status={item.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <ProcurementEmptyState title="No requisitions found" />
      )}
    </div>
  );
}
