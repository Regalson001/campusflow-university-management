import { FileText, Download } from "lucide-react";
import { demoContracts } from "../hr.data";
import HRPageHeader from "../components/HRPageHeader";

export default function StaffContractsPage() {
  return (
    <div className="space-y-6">
      <HRPageHeader title="Staff Contracts & Documents" description="Review employment contract metadata and document records." />

      <div className="rounded-2xl border bg-white p-5">
        <div className="mb-5 flex items-center gap-3">
          <FileText className="text-indigo-600" />
          <h2 className="font-bold text-slate-900">Employment contracts</h2>
        </div>
        <div className="space-y-3">
          {demoContracts.map((contract) => (
            <div key={contract.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-slate-100 p-3"><FileText size={20} /></div>
                <div>
                  <p className="font-semibold text-slate-900">{contract.staffName}</p>
                  <p className="text-xs text-slate-500">{contract.documentName}</p>
                  <p className="mt-1 text-xs capitalize text-slate-500">{contract.contractType} · Started {contract.startDate}</p>
                </div>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${contract.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{contract.status}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Document names are sample metadata only. No actual contract files are stored or made downloadable by this page.
      </p>
    </div>
  );
}
