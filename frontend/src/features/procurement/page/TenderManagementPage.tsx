import { useState } from "react";
import { Gavel, CalendarDays, Users } from "lucide-react";
import ProcurementPageHeader from "../components/ProcurementPageHeader";
import { demoTenders } from "../procurement.data";
import { formatProcurementKES, formatProcurementDate } from "../procurement.utils";

export default function TenderManagementPage() {
  const [filter, setFilter] = useState("all");

  const tenders = demoTenders.filter(
    (item) => filter === "all" || item.status === filter,
  );

  const styles: Record<string, string> = {
    open: "bg-emerald-50 text-emerald-700",
    closed: "bg-slate-100 text-slate-700",
    under_evaluation: "bg-amber-50 text-amber-700",
    awarded: "bg-blue-50 text-blue-700",
    cancelled: "bg-rose-50 text-rose-700",
  };

  return (
    <div>
      <ProcurementPageHeader
        title="Tender management"
        description="Monitor sample tender notices, submission windows, estimated values and evaluation progress."
      />

      <div className="mb-5">
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        >
          <option value="all">All tenders</option>
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="under_evaluation">Under evaluation</option>
          <option value="awarded">Awarded</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {tenders.map((tender) => (
          <article key={tender.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-3">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <Gavel size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-indigo-600">{tender.reference}</p>
                  <h2 className="mt-1 font-bold text-slate-900">{tender.title}</h2>
                  <p className="mt-1 text-xs text-slate-500">{tender.category}</p>
                </div>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[tender.status]}`}>
                {tender.status.replaceAll("_", " ")}
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-400">Estimated value</p>
                <p className="mt-1 font-bold">{formatProcurementKES(tender.estimatedValue)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Applications received</p>
                <p className="mt-1 flex items-center gap-2 font-bold">
                  <Users size={16} /> {tender.applications}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Published</p>
                <p className="mt-1 text-sm">{formatProcurementDate(tender.publishedDate)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Closing date</p>
                <p className="mt-1 flex items-center gap-2 text-sm">
                  <CalendarDays size={15} /> {formatProcurementDate(tender.closingDate)}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
